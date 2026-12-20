import { formatRs } from './pricing';
type OrderMessage = {
  number: string;
  customer: { name: string };
  advance: number;
  balance: number;
  tracking?: { courier?: string; number?: string; dispatchCity?: string; expectedFinish?: string };
};
export function statusMessage(status: string, o: OrderMessage, billUrl: string) {
  const first = o.customer.name.split(' ')[0];
  switch (status) {
    case 'CONFIRMED':
      return {
        subject: `We have your order, ${o.number}`,
        body: `Thank you, ${first}! Your order is confirmed. Here is your bill: ${billUrl}. We will confirm your finish date.`,
      };
    case 'ADVANCE_PAID':
      return {
        subject: `Advance received for ${o.number}`,
        body: `Thank you, ${first}. We have recorded your advance for ${o.number}.`,
      };
    case 'DESIGN_SENT':
      return {
        subject: 'Your design is ready to check',
        body: 'Please look closely at the spelling and dates. Reply Approved, or tell us what to change.',
      };
    case 'APPROVED':
      return {
        subject: `Design approved for ${o.number}`,
        body: 'Thank you for approving the design. We will begin stitching soon.',
      };
    case 'STITCHING':
      return {
        subject: 'Your piece is on the hoop',
        body: 'We have started stitching your piece. We will update you when it is ready.',
      };
    case 'BALANCE_DUE':
      return {
        subject: 'It is finished!',
        body: `Your piece is ready. Please pay the balance of ${formatRs(o.balance)} once we confirm the details with you.`,
      };
    case 'DISPATCHED':
      return {
        subject: 'Your parcel is on its way',
        body: `${o.tracking?.courier || 'The courier'} has your parcel${o.tracking?.dispatchCity ? ' from ' + o.tracking.dispatchCity : ''}. Tracking number: ${o.tracking?.number || 'We will share it soon'}.`,
      };
    case 'DELIVERED':
      return {
        subject: `Order ${o.number} delivered`,
        body: 'We hope you love it. A short review helps a small handmade business more than you might think.',
      };
    case 'CANCELLED':
      return {
        subject: `Order ${o.number} is cancelled`,
        body: `Your order ${o.number} is cancelled. We will contact you about any refund due.`,
      };
    default:
      return null;
  }
}
