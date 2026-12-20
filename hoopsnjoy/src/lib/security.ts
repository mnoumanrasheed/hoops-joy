import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { cookies, headers } from 'next/headers';
import { db } from './db';
import { Admin, RateLimit } from './models';
export const hash = (s: string) => createHash('sha256').update(s).digest('hex');
export const token = () => randomBytes(32).toString('base64url');
function secret() {
  if (!process.env.AUTH_SECRET || process.env.AUTH_SECRET.length < 32)
    throw new Error('AUTH_SECRET must be at least 32 characters');
  return process.env.AUTH_SECRET;
}
export function sign(payload: string) {
  return createHmac('sha256', secret()).update(payload).digest('hex');
}
export async function session() {
  const raw = (await cookies()).get('hj_admin')?.value;
  if (!raw) return null;
  const [email, expires, signature] = raw.split('.');
  if (!email || !expires || !signature || Number(expires) < Date.now()) return null;
  const expected = sign(`${email}.${expires}`);
  if (signature.length !== expected.length || !timingSafeEqual(Buffer.from(signature), Buffer.from(expected)))
    return null;
  await db();
  const admin = await Admin.findOne({ email: Buffer.from(email, 'base64url').toString('utf8') }).lean();
  return admin ? { email: admin.email as string, role: admin.role as string } : null;
}
export async function requireAdmin(owner = false) {
  const user = await session();
  if (!user || (owner && user.role !== 'owner')) throw new Error('Unauthorized');
  return user;
}
export async function sameOrigin() {
  const h = await headers();
  const origin = h.get('origin');
  const host = h.get('host');
  if (origin && host && new URL(origin).host !== host) throw new Error('Invalid origin');
}
export async function rateLimit(name: string, limit: number, minutes: number) {
  await db();
  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const key = hash(`${name}:${ip}`);
  const now = new Date();
  const entry = await RateLimit.findOneAndUpdate(
    { key, resetAt: { $gt: now } },
    { $inc: { count: 1 } },
    { new: true },
  );
  if (entry) {
    if (entry.count > limit) throw new Error('Too many requests. Please try again later.');
    return;
  }
  await RateLimit.updateOne(
    { key },
    { $set: { count: 1, resetAt: new Date(Date.now() + minutes * 60000) } },
    { upsert: true },
  );
}
export function safeError(e: unknown) {
  return e instanceof Error ? e.message : 'Something went wrong';
}
