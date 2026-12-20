import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { db } from '@/lib/db';
import { Outbox } from '@/lib/models';
export const runtime = 'nodejs';
export async function GET(req: Request) {
  if (!process.env.CRON_SECRET || req.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`)
    return new NextResponse('Unauthorized', { status: 401 });
  await db();
  const jobs = await Outbox.find({ status: { $in: ['pending', 'failed'] }, attempts: { $lt: 5 } }).limit(20);
  let sent = 0;
  for (const job of jobs) {
    job.attempts++;
    if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM || !job.to) {
      job.status = 'pending';
      job.lastError = 'Email provider or recipient not configured';
      await job.save();
      continue;
    }
    try {
      const response = await new Resend(process.env.RESEND_API_KEY).emails.send({
        from: process.env.EMAIL_FROM,
        to: job.to,
        subject: job.subject,
        text: job.body,
      });
      if (response.error) throw new Error(response.error.message);
      job.status = 'sent';
      job.lastError = '';
      sent++;
    } catch (e) {
      job.status = 'failed';
      job.lastError = e instanceof Error ? e.message : 'Email failed';
    }
    await job.save();
  }
  return NextResponse.json({ processed: jobs.length, sent });
}
