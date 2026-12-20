import bcrypt from 'bcryptjs';
import { authenticator } from 'otplib';
import { db } from '../src/lib/db';
import { Admin } from '../src/lib/models';
const email = process.env.ADMIN_BOOTSTRAP_EMAIL?.toLowerCase();
const password = process.env.ADMIN_BOOTSTRAP_PASSWORD;
if (!email || !password || password.length < 16)
  throw new Error('Set ADMIN_BOOTSTRAP_EMAIL and a password of at least 16 characters.');
await db();
if (await Admin.countDocuments()) throw new Error('Admin already exists. Bootstrap is one-time only.');
const secret = authenticator.generateSecret();
await Admin.create({
  email,
  passwordHash: await bcrypt.hash(password, 12),
  role: 'owner',
  totpSecret: secret,
});
console.log('Add this TOTP secret to your authenticator app, then remove it from terminal history:', secret);
process.exit(0);
