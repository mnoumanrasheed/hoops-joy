import Link from 'next/link';
const links = [
  ['Dashboard', '/admin'],
  ['Products', '/admin/products'],
  ['Orders', '/admin/orders'],
  ['Custom requests', '/admin/custom-requests'],
  ['Reviews', '/admin/reviews'],
  ['Media', '/admin/media'],
  ['Discounts', '/admin/discounts'],
  ['Occasions', '/admin/occasions'],
  ['Exhibitions', '/admin/exhibitions'],
  ['Messages', '/admin/messages'],
  ['Newsletter', '/admin/newsletter'],
  ['Settings', '/admin/settings'],
  ['Audit log', '/admin/audit-log'],
  ['Analytics', '/admin/analytics'],
];
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-layout">
      <aside className="admin-side">
        <Link className="brand" href="/admin">
          HOOPS & JOY
        </Link>
        {links.map(([n, url]) => (
          <Link href={url} key={url}>
            {n}
          </Link>
        ))}
        <Link href="/">Storefront ↗</Link>
      </aside>
      <div className="admin-main">{children}</div>
    </div>
  );
}
