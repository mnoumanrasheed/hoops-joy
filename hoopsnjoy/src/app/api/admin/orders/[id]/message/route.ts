import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Order, Settings } from '@/lib/models';
import { requireAdmin, sign } from '@/lib/security';
import { statusMessage } from '@/lib/status-messages';
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    await db();
    const { id } = await params;
    const [o, s] = await Promise.all([Order.findById(id).lean(), Settings.findById('main').lean()]);
    if (!o || !s?.whatsapp) throw new Error('Order or WhatsApp settings unavailable');
    const note = statusMessage(
      o.status,
      o as Parameters<typeof statusMessage>[1],
      `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/bill/${sign('bill:' + o.idempotency)}`,
    );
    if (!note) throw new Error('No message for this status');
    const phone = String(o.customer.phone).replace(/^0/, '92').replace(/\D/g, '');
    return NextResponse.json({
      subject: note.subject,
      message: note.body,
      url: `https://wa.me/${phone}?text=${encodeURIComponent(note.body)}`,
    });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Unavailable' }, { status: 400 });
  }
}
