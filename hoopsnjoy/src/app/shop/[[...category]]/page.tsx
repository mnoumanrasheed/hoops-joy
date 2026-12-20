import Link from 'next/link';
import { notFound } from 'next/navigation';
import { categories, occasions } from '@/lib/catalogue';
import { catalogue, recipientPicks } from '@/lib/showcase';
import { ItemGrid } from '@/components/shop/item-card';

export default async function Shop({
  params,
  searchParams,
}: {
  params: Promise<{ category?: string[] }>;
  searchParams: Promise<Record<string, string>>;
}) {
  const { category = [] } = await params;
  const q = await searchParams;
  const cat = category[0];
  if (cat && !categories.some((c) => c.slug === cat)) notFound();
  let items = await catalogue();
  const hasPrices = items.some((p) => p.price !== null);
  if (cat) items = items.filter((p) => p.category === cat);
  if (q.occasion) items = items.filter((p) => p.occasions.includes(q.occasion));
  if (q.for && recipientPicks[q.for])
    items = items.filter((p) => recipientPicks[q.for].codes.includes(p.code));
  if (q.q)
    items = items.filter((p) => (p.title + ' ' + p.description).toLowerCase().includes(q.q.toLowerCase()));
  if (q.personalizable === 'yes') items = items.filter((p) => p.personalizable);
  if (q.max) items = items.filter((p) => p.price !== null && p.price <= Number(q.max));
  if (q.sort === 'price-asc') items.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  if (q.sort === 'price-desc') items.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
  const info = categories.find((c) => c.slug === cat);
  const base = cat ? '/shop/' + cat : '/shop';
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">The collection</span>
          <h1>{info?.title || 'Shop everything'}</h1>
          <p>{info?.description || 'Hoops, totes, clothing and gift boxes, all embroidered by hand.'}</p>
          <nav className="chips" aria-label="Categories">
            <Link href="/shop" aria-current={!cat ? 'page' : undefined}>
              All
            </Link>
            {categories.map((c) => (
              <Link key={c.slug} href={'/shop/' + c.slug} aria-current={cat === c.slug ? 'page' : undefined}>
                {c.title.replace('Hand-Embroidered ', '')}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <div className="container section tight">
        <form className="filters" action={base} key={JSON.stringify(q) + base}>
          <label>
            Search
            <input
              name="q"
              type="search"
              placeholder="Search hoops, totes, gifts…"
              defaultValue={q.q || ''}
            />
          </label>
          <label>
            Occasion
            <select name="occasion" defaultValue={q.occasion || ''}>
              <option value="">Any occasion</option>
              {occasions.map(([slug, title]) => (
                <option key={slug} value={slug}>
                  {title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Personalisation
            <select name="personalizable" defaultValue={q.personalizable || ''}>
              <option value="">All pieces</option>
              <option value="yes">Can be personalised</option>
            </select>
          </label>
          {hasPrices && (
            <>
              <label>
                Max price (Rs)
                <input name="max" type="number" min="0" defaultValue={q.max || ''} />
              </label>
              <label>
                Sort
                <select name="sort" defaultValue={q.sort || ''}>
                  <option value="">Featured</option>
                  <option value="price-asc">Price low to high</option>
                  <option value="price-desc">Price high to low</option>
                </select>
              </label>
            </>
          )}
          <button>Apply</button>
        </form>
        <div className="result-bar">
          <span>
            {items.length} {items.length === 1 ? 'design' : 'designs'}
            {q.for && recipientPicks[q.for] ? ` for ${recipientPicks[q.for].label.toLowerCase()}` : ''}
          </span>
          {Object.values(q).some(Boolean) && <Link href={base}>Clear filters</Link>}
        </div>
        {items.length ? (
          <ItemGrid items={items} />
        ) : (
          <div className="empty">
            <h3>Nothing matches those filters yet.</h3>
            <p>Clear a filter, or tell us what you are looking for and we will make it.</p>
            <div className="button-row">
              <Link className="button ghost" href={base}>
                Clear filters
              </Link>
              <Link className="button" href="/custom-order">
                Start a custom order
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
