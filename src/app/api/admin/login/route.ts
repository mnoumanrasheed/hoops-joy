import { NextResponse } from 'next/server';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { authenticator } from 'otplib';
import { db } from '@/lib/db';
import { Admin } from '@/lib/models';
import { rateLimit, sameOrigin, sign } from '@/lib/security';
export async function POST(req: Request) {
  try {
    await sameOrigin();
    await rateLimit('admin-login', 8, 15);
    const { email, password, code } = z
      .object({ email: z.email(), password: z.string(), code: z.string().regex(/^\d{6}$/) })
      .parse(await req.json());
    await db();
    const admin = await Admin.findOne({ email: email.toLowerCase() });
    if (
      !admin ||
      (admin.lockedUntil && admin.lockedUntil > new Date()) ||
      !(await bcrypt.compare(password, admin.passwordHash)) ||
      !authenticator.check(code, admin.totpSecret)
    ) {
      if (admin) {
        admin.failed = (admin.failed || 0) + 1;
        if (admin.failed >= 5) admin.lockedUntil = new Date(Date.now() + 15 * 60000);
        await admin.save();
      }
      return NextResponse.json({ error: 'Invalid credentials or authenticator code.' }, { status: 401 });
    }
    admin.failed = 0;
    admin.lockedUntil = undefined;
    await admin.save();
    const encoded = Buffer.from(admin.email).toString('base64url');
    const expires = String(Date.now() + 8 * 3600000);
    const value = `${encoded}.${expires}.${sign(`${encoded}.${expires}`)}`;
    const response = NextResponse.json({ ok: true });
    response.cookies.set('hj_admin', value, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 8 * 3600,
    });
    return response;
  } catch {
    return NextResponse.json({ error: 'Login unavailable.' }, { status: 400 });
  }
}
