import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Item } from '@/lib/showcase';

export function ItemCard({ item: p, priority }: { item: Item; priority?: boolean }) {
  return (
    <article className="product">
      <Link href={'/product/' + p.slug} className="product-media">
        <Image
          src={p.image}
          alt={p.alt}
          width={600}
          height={600}
          sizes="(max-width: 800px) 50vw, 290px"
          priority={priority}
        />
        {p.personalizable && <span className="badge">Personalise it</span>}
        {p.illustration && <span className="art-note">Illustration</span>}
      </Link>
      <div className="product-info">
        <h3>
          <Link href={'/product/' + p.slug}>{p.title}</Link>
        </h3>
        <p className="product-desc">{p.description}</p>
        <Link href={'/product/' + p.slug} className="product-foot">
          <span>{p.price === null ? 'Price on request' : `From Rs ${p.price.toLocaleString('en-PK')}`}</span>
          <ArrowUpRight size={18} aria-hidden />
        </Link>
      </div>
    </article>
  );
}
export function ItemGrid({ items }: { items: Item[] }) {
  return (
    <div className="products">
      {items.map((p, i) => (
        <ItemCard key={p.code} item={p} priority={i < 2} />
      ))}
    </div>
  );
}
