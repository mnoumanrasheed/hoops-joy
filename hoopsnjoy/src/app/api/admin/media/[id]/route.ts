import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';
import { db } from '@/lib/db';
import { Media } from '@/lib/models';
import { requireAdmin } from '@/lib/security';
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  await db();
  const { id } = await params;
  const media = await Media.findById(id).lean();
  if (!media || media.privacy !== 'private') return new NextResponse('Not found', { status: 404 });
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  const url = cloudinary.url(media.publicId, {
    type: 'private',
    sign_url: true,
    secure: true,
    expires_at: Math.floor(Date.now() / 1000) + 300,
  });
  return NextResponse.redirect(url, { headers: { 'Cache-Control': 'private, no-store' } });
}
