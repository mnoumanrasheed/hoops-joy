import { notFound } from 'next/navigation';
import Link from 'next/link';
import { occasions } from '@/lib/catalogue';
import { catalogue } from '@/lib/showcase';
import { ItemGrid } from '@/components/shop/item-card';
import { OccasionLinks } from '@/components/layout/occasion-links';

export default async function Occasion({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const occasion = occasions.find((o) => o[0] === slug);
  if (!occasion) notFound();
  const items = (await catalogue()).filter((p) => p.occasions.includes(slug));
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">For every occasion</span>
          <h1>{occasion[2]}</h1>
          <p>Find a stitched gift for someone you love.</p>
        </div>
      </header>
      <div className="container section">
        {items.length ? (
          <ItemGrid items={items} />
        ) : (
          <div className="empty">
            <p>No ready to order pieces for this occasion yet.</p>
            <Link className="button" href="/custom-order">
              Tell us your idea
            </Link>
          </div>
        )}
        <div className="section-head center other">
          <h2>Other celebrations</h2>
        </div>
        <OccasionLinks />
      </div>
    </>
  );
}
