import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Order } from '@/lib/models';
import { hash } from '@/lib/security';
import { formatRs } from '@/lib/pricing';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const esc = (s: unknown) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );
export async function GET(_: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!/^[\w-]{40,50}$/.test(token)) return new NextResponse('Not found', { status: 404 });
  await db();
  const o = await Order.findOne({ tokenHash: hash(token) }).lean();
  if (!o) return new NextResponse('Not found', { status: 404 });
  const rows = o.items
    .map(
      (i: {
        title: string;
        code: string;
        quantity: number;
        unitPrice: number;
        choices: Record<string, string>;
      }) =>
        `<tr><td><b>${esc(i.title)}</b> (${esc(i.code)})<br>${Object.entries(i.choices)
          .map(([k, v]) => `${esc(k)}: <bdi>${esc(v)}</bdi>`)
          .join(
            '<br>',
          )}</td><td>${i.quantity}</td><td>${formatRs(i.unitPrice)}</td><td>${formatRs(i.quantity * i.unitPrice)}</td></tr>`,
    )
    .join('');
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>@import url('https://fonts.googleapis.com/css2?family=Amiri&family=Noto+Nastaliq+Urdu&display=swap');@page{size:A4;margin:16mm}body{font:14px Arial,'Noto Nastaliq Urdu',Amiri,sans-serif;color:#34112b}h1{font-size:30px}header{border-bottom:3px solid #efcafe;padding-bottom:18px}table{width:100%;border-collapse:collapse;margin:28px 0}td,th{border-bottom:1px solid #ddd;padding:10px;text-align:left;vertical-align:top}tr{break-inside:avoid}.total{text-align:right;font-size:17px}bdi{unicode-bidi:isolate}</style></head><body><header><h1>HOOPS & JOY EMBROIDERY</h1><p>Bill ${esc(o.number)} · ${new Date(o.createdAt).toLocaleDateString('en-PK', { timeZone: 'Asia/Karachi' })} · UNPAID — Pending Hoops & Joy Confirmation</p></header><p><b>${esc(o.customer.name)}</b><br>${esc(o.customer.address)}, ${esc(o.customer.city)}<br>${esc(o.customer.phone)}</p><table><thead><tr><th>Item and choices</th><th>Qty</th><th>Unit</th><th>Line total</th></tr></thead><tbody>${rows}</tbody></table><div class="total"><p>Subtotal ${formatRs(o.subtotal)}</p><p>Discount −${formatRs(o.discount || 0)}</p><p>Delivery ${formatRs(o.delivery)}</p><h2>Total ${formatRs(o.total)}</h2><p>Advance due ${formatRs(o.advance)} · Balance ${formatRs(o.balance)}</p></div><p>Pay only after Hoops & Joy confirms your order on WhatsApp. A bill alone is not proof of payment.</p></body></html>`;
  try {
    const { chromium } = await import('playwright');
    const browser = await chromium.launch({ headless: true });
    try {
      const page = await browser.newPage();
      await page.setContent(html, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const pdf = await page.pdf({ format: 'A4', printBackground: true });
      return new NextResponse(Buffer.from(pdf), {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="${o.number}.pdf"`,
          'Cache-Control': 'private, no-store',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      });
    } finally {
      await browser.close();
    }
  } catch {
    return NextResponse.json(
      { error: 'PDF browser is unavailable on this host. Use Print → Save as PDF on the bill page.' },
      { status: 503 },
    );
  }
}
