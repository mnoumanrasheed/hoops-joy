import { NextResponse } from 'next/server';
import { createOrder } from '@/lib/orders';
import { rateLimit, sameOrigin, safeError } from '@/lib/security';
export const runtime = 'nodejs';
export async function POST(req: Request) {
  try {
    await sameOrigin();
    await rateLimit('checkout', 5, 60);
    const out = await createOrder(await req.json());
    return NextResponse.json(out, { status: out.existing ? 200 : 201 });
  } catch (e) {
    return NextResponse.json({ error: safeError(e) }, { status: 400 });
  }
}
