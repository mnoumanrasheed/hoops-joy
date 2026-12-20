import { requireAdmin } from '@/lib/security';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import {
  Product,
  Order,
  CustomRequest,
  Review,
  Discount,
  Exhibition,
  Contact,
  Newsletter,
  Media,
  Audit,
} from '@/lib/models';
import { AdminEditor } from '@/components/admin/admin-editor';
const models: Record<string, typeof Product> = {
  products: Product,
  orders: Order,
  'custom-requests': CustomRequest,
  reviews: Review,
  discounts: Discount,
  exhibitions: Exhibition,
  messages: Contact,
  newsletter: Newsletter,
  media: Media,
  'audit-log': Audit,
};
export default async function Editor({ params }: { params: Promise<{ section: string; id: string }> }) {
  await requireAdmin();
  const { section, id } = await params;
  const model = models[section];
  if (!model) notFound();
  await db();
  const data =
    id === 'new'
      ? {}
      : await model
          .findById(id)
          .lean()
          .catch(() => null);
  if (!data && id !== 'new') notFound();
  return (
    <>
      <h1 style={{ fontSize: '2.5rem' }}>{id === 'new' ? 'New ' + section : section}</h1>
      <AdminEditor section={section} id={id} initial={JSON.parse(JSON.stringify(data || {}))} />
    </>
  );
}
