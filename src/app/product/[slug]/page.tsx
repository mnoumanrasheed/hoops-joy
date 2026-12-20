import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { published } from '@/lib/public';
import { catalogue, extraViews } from '@/lib/showcase';
import { ProductOptions } from '@/components/shop/product-options';
import { ItemGrid } from '@/components/shop/item-card';

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [items, live] = await Promise.all([catalogue(), published()]);
  const item = items.find((p) => p.slug === slug);
  if (!item) notFound();
  const product = live.find((p) => p.code === item.code);
  const images = product
    ? product.images
    : [
        { url: item.image, alt: item.alt },
        ...extraViews(item.code).map((url, i) => ({ url, alt: `${item.title}, view ${i + 2}` })),
      ];
  const related = items.filter((x) => x.code !== item.code && x.category === item.category).slice(0, 4);
  const care =
    item.category === 'hoops'
      ? 'Hang away from direct sunlight and damp. Dust lightly with a soft dry brush. Do not wash or iron.'
      : 'Hand wash inside out in cold water with mild soap. Do not bleach, wring or tumble dry. Dry in shade. Iron on the reverse side, never directly on the stitches.';
  return (
    <div className="container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/shop">Shop</Link> /{' '}
        <Link href={'/shop/' + item.category}>{item.category.replace('-', ' ')}</Link> /{' '}
        <span>{item.title}</span>
      </nav>
      <div className="product-layout">
        <div className="gallery">
          <div className="gallery-main">
            <Image
              src={images[0].url}
              alt={images[0].alt || item.title}
              width={1200}
              height={1200}
              sizes="(max-width: 900px) 100vw, 580px"
              priority
            />
            {item.illustration && <span className="art-note">Design illustration</span>}
          </div>
          {images.length > 1 && (
            <div className="thumbs">
              {images.slice(1).map((im, i) => (
                <Image key={i} src={im.url} alt={im.alt || item.title} width={150} height={150} />
              ))}
            </div>
          )}
        </div>
        <div className="product-panel">
          <span className="eyebrow">
            {item.category.replace('-', ' ')} · {item.code}
          </span>
          <h1>{item.title}</h1>
          <p className="lead" dir="auto">
            {item.description}
          </p>
          {product ? (
            <ProductOptions product={product} />
          ) : (
            <div className="quote-box">
              <strong>Price on request</strong>
              <p>
                Send us the names, date and colours you would like. We will reply with a price and a date
                before you pay anything.
              </p>
              <Link className="button" href={'/custom-order?design=' + item.code}>
                Request a price
              </Link>
              {item.illustration && (
                <small>
                  The picture is an illustration of the design, not a photo of a finished piece. Each piece is
                  made by hand.
                </small>
              )}
            </div>
          )}
          <p className="muted">Need it by a certain date? Message us before ordering.</p>
          <details open>
            <summary>Description</summary>
            <p dir="auto">{item.description}</p>
          </details>
          <details>
            <summary>Care</summary>
            <p>{care}</p>
          </details>
          <details>
            <summary>Delivery &amp; returns</summary>
            <p>
              <Link href="/delivery">Delivery</Link> · <Link href="/returns">Returns</Link>
            </p>
          </details>
        </div>
      </div>
      {related.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2>You may also like</h2>
          </div>
          <ItemGrid items={related} />
        </section>
      )}
    </div>
  );
}
