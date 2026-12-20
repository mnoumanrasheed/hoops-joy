import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';
import { db } from '@/lib/db';
import { Media, Audit } from '@/lib/models';
export const runtime = 'nodejs';
export async function GET(req: Request) {
  if (!process.env.CRON_SECRET || req.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`)
    return new NextResponse('Unauthorized', { status: 401 });
  await db();
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  const due = await Media.find({ privacy: 'private', deleteAfter: { $lte: new Date() } }).limit(50);
  let deleted = 0;
  for (const media of due) {
    try {
      await cloudinary.uploader.destroy(media.publicId, { type: 'private', resource_type: 'image' });
      await media.deleteOne();
      deleted++;
    } catch (e) {
      await Audit.create({
        actor: 'retention-job',
        action: 'media.delete.failed',
        target: String(media._id),
        details: { error: e instanceof Error ? e.message : 'unknown' },
      });
    }
  }
  return NextResponse.json({ due: due.length, deleted });
}
