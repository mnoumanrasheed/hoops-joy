import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';
import { db } from '@/lib/db';
import { CustomRequest, Counter, Outbox, Media } from '@/lib/models';
import { customRequest } from '@/lib/validation';
import { rateLimit, safeError, sameOrigin } from '@/lib/security';
export const runtime = 'nodejs';
export async function POST(req: Request) {
  try {
    await sameOrigin();
    await rateLimit('custom', 3, 60);
    const form = await req.formData();
    const files = form.getAll('photos').filter((x) => x instanceof File) as File[];
    if (files.length > 5) throw new Error('Please choose no more than five images.');
    const data = customRequest.parse(JSON.parse(String(form.get('data') || '{}')));
    if (files.length && !process.env.CLOUDINARY_API_SECRET)
      throw new Error(
        'Photo uploads are not configured yet. Please send without photos or contact the shop.',
      );
    await db();
    const media: string[] = [];
    if (files.length) {
      cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
      });
      for (const file of files) {
        if (file.size > 10 * 1024 * 1024) throw new Error('That photo is over 10 MB.');
        const buffer = Buffer.from(await file.arrayBuffer());
        const jpeg = buffer[0] === 0xff && buffer[1] === 0xd8;
        const png = buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
        if (!jpeg && !png) throw new Error('Only JPG and PNG photos are allowed.');
        const result = await new Promise<{ public_id: string }>((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            {
              folder: 'hoopsnjoy/customer',
              type: 'private',
              resource_type: 'image',
              exif: false,
              overwrite: false,
            },
            (err, res) => (err ? reject(err) : resolve(res as { public_id: string })),
          );
          stream.end(buffer);
        });
        media.push(result.public_id);
        await Media.create({
          publicId: result.public_id,
          privacy: 'private',
          resourceType: 'image',
          ownerConsent: false,
        });
      }
    }
    const counter = await Counter.findOneAndUpdate(
      { _id: 'request' },
      { $inc: { value: 1 } },
      { upsert: true, new: true },
    );
    const number = `HJ-R-${String(counter.value).padStart(6, '0')}`;
    await CustomRequest.create({
      number,
      customer: { name: data.name, phone: data.phone, city: data.city, email: data.email },
      description: data.description,
      itemType: data.itemType,
      occasion: data.occasion,
      stitchText: data.stitchText,
      sizeColours: data.sizeColours,
      quantity: data.quantity,
      neededBy: data.neededBy,
      budget: data.budget,
      media,
      status: 'NEW',
    });
    await Outbox.create({
      kind: 'custom-request',
      to: process.env.BUSINESS_EMAIL || '',
      subject: `Custom request ${number}`,
      body: `New custom request ${number} awaits review.`,
      status: 'pending',
    });
    return NextResponse.json({ number }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: safeError(e) }, { status: 400 });
  }
}
