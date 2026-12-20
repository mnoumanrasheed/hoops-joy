export const dynamic = 'force-dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Gift, Hand, PenLine, Truck, Camera } from 'lucide-react';
import { categories, occasions } from '@/lib/catalogue';
import { categoryArt, galleryPhotos, occasionIntros } from '@/lib/content';
import { approvedReviews, publicSettings } from '@/lib/public';
import { artFor, catalogue, recipientPicks, occasionPicks } from '@/lib/showcase';
import { ItemGrid } from '@/components/shop/item-card';
import { NamePreview } from '@/components/home/name-preview';
import { OccasionShowcase } from '@/components/home/occasion-showcase';

const date = (d: string) =>
  new Date(d).toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Karachi',
  });

export default async function Home() {
  const [items, reviews, settings] = await Promise.all([catalogue(), approvedReviews(), publicSettings()]);
  const byCode = new Map(items.map((i) => [i.code, i]));
  const pick = (codes: string[]) => codes.map((c) => byCode.get(c)).filter((i) => i !== undefined);
  const live = items.filter((i) => i.price !== null);
  const favourites =
    live.length >= 4 ? live.slice(0, 8) : pick(['H01', 'H04', 'H10', 'T01', 'H13', 'G02', 'H03', 'T05']);
  const slides = occasions.map(([slug, label, heading]) => ({
    slug,
    label,
    heading,
    intro: occasionIntros[slug],
    picks: pick(occasionPicks[slug])
      .slice(0, 3)
      .map((p) => ({ slug: p.slug, title: p.title, image: p.image })),
  }));
  const hero = artFor('hero');
  const calendar: { title: string; date: string; cutoff: string }[] = settings?.calendar || [];

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Hand embroidery · Made in Pakistan</span>
            <h1>
              Give them a gift with <em>their name</em> in it
            </h1>
            <p>
              Hand-embroidered hoops, tote bags, clothing and gift boxes, made to order for the people you
              love.
            </p>
            <div className="button-row">
              <Link className="button" href="/shop">
                Shop the collection <ArrowRight size={18} aria-hidden />
              </Link>
              <Link className="button ghost" href="/custom-order">
                Design your own
              </Link>
            </div>
            <ul className="hero-points">
              <li>Urdu, Arabic &amp; English</li>
              <li>Design preview before stitching</li>
              <li>Bill before you pay</li>
            </ul>
          </div>
          <div className="hero-art">
            <div className="hero-ring">
              <Image
                src={hero.image}
                alt="A couple’s name hoop with stitched flowers and a pearl border"
                width={1200}
                height={1200}
                sizes="(max-width: 900px) 90vw, 540px"
                priority
              />
            </div>
            {byCode.get('H10') && (
              <Link href={'/product/' + byCode.get('H10')!.slug} className="hero-float a">
                <Image src={byCode.get('H10')!.image} alt="Mera Ghar hoop" width={200} height={200} />
              </Link>
            )}
            {byCode.get('T02') && (
              <Link href={'/product/' + byCode.get('T02')!.slug} className="hero-float b">
                <Image src={byCode.get('T02')!.image} alt="Cactus tote" width={200} height={200} />
              </Link>
            )}
            {hero.illustration && <small className="hero-note">Design illustration</small>}
          </div>
        </div>
      </section>

      <section className="promises">
        <div className="container">
          {[
            [Hand, 'Made by hand', 'With care in every piece.'],
            [PenLine, 'Personalised for you', 'Names, dates, colours and verses.'],
            [Truck, 'Delivered across Pakistan', 'Packed safely, ready to gift.'],
          ].map(([Icon, title, text]) => {
            const I = Icon as typeof Hand;
            return (
              <div key={title as string}>
                <span>
                  <I size={22} aria-hidden />
                </span>
                <div>
                  <h3>{title as string}</h3>
                  <p>{text as string}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Explore</span>
            <h2>Shop by category</h2>
          </div>
          <div className="categories">
            {categories.map((c) => (
              <Link key={c.slug} href={'/shop/' + c.slug}>
                <span className="stitch-circle">
                  <Image
                    src={artFor(categoryArt[c.slug]).image}
                    alt=""
                    width={420}
                    height={420}
                    sizes="(max-width: 800px) 45vw, 250px"
                  />
                </span>
                <h3>{c.title.replace('Hand-Embroidered ', '')}</h3>
                <small>
                  {((n) => n + (n === 1 ? ' design' : ' designs'))(
                    items.filter((i) => i.category === c.slug).length,
                  )}
                </small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section pale">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Favourites</span>
              <h2>Favourites to personalise</h2>
              <p>Pick a design, then add the name and date.</p>
            </div>
            <Link className="text-link" href="/shop">
              See all products <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
          <ItemGrid items={favourites} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Try it</span>
            <h2>See their name on a hoop</h2>
            <p>Type a name in English, Urdu or Arabic and choose your colours.</p>
          </div>
          <NamePreview />
        </div>
      </section>

      <OccasionShowcase slides={slides} />

      <section className="section pale">
        <div className="container">
          <form className="finder" action="/shop">
            <div>
              <span className="finder-icon">
                <Gift size={26} aria-hidden />
              </span>
              <h2>Find the right gift</h2>
              <p>Tell us who it is for.</p>
            </div>
            <label>
              Who is it for?
              <select name="for">
                {Object.entries(recipientPicks).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Occasion
              <select name="occasion">
                <option value="">Any occasion</option>
                {occasions.map(([slug, title]) => (
                  <option key={slug} value={slug}>
                    {title}
                  </option>
                ))}
              </select>
            </label>
            <button>Find gifts</button>
          </form>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split-art">
            <Image
              src={artFor('G02').image}
              alt="Gift box for her with a floral hoop and self-care treats"
              width={700}
              height={700}
              sizes="(max-width: 900px) 90vw, 500px"
            />
            <Image
              className="overlap"
              src={artFor('H03').image}
              alt="Nikah verse hoop"
              width={360}
              height={360}
              sizes="220px"
            />
          </div>
          <div>
            <span className="eyebrow">Custom orders</span>
            <h2>Have something else in mind?</h2>
            <p className="lead">
              Send us a photo, a verse or a rough idea. We will reply with a price before you pay anything.
            </p>
            <ol className="steps">
              {['Tell us your idea', 'Get a price', 'Approve the design', 'We stitch and send it'].map(
                (s) => (
                  <li key={s}>{s}</li>
                ),
              )}
            </ol>
            <Link className="button" href="/custom-order">
              Start a custom order <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {calendar.length > 0 && (
        <section className="section pale">
          <div className="container">
            <div className="section-head center">
              <span className="eyebrow">Plan ahead</span>
              <h2>Gifting calendar</h2>
            </div>
            <div className="grid cards-3">
              {calendar.map((e, i) => (
                <div className="card card-body" key={i}>
                  <h3>{e.title}</h3>
                  <p>{date(e.date)}</p>
                  <p className="muted">
                    {new Date(e.cutoff) < new Date()
                      ? 'Too late for names. Ask us about ready-made gifts.'
                      : `Personalised orders by ${date(e.cutoff)}`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head center">
              <span className="eyebrow">From our customers</span>
              <h2>Kind words from customers</h2>
            </div>
            <div className="grid cards-3">
              {reviews.slice(0, 3).map((r, i) => (
                <blockquote className="quote" key={i}>
                  <p dir="auto">“{r.text}”</p>
                  <footer>— {r.displayName}</footer>
                </blockquote>
              ))}
            </div>
            <p className="center">
              <Link className="text-link" href="/reviews">
                Read reviews <ArrowRight size={17} aria-hidden />
              </Link>
            </p>
          </div>
        </section>
      )}

      <section className="insta">
        <div className="container">
          <Camera size={28} aria-hidden />
          <h2>Fresh off the hoop</h2>
          <p>See new work first on Instagram.</p>
          <div className="gallery-grid">
            {galleryPhotos.map(([f, alt]) => (
              <a key={f} href="https://www.instagram.com/hoopsnjoy/" target="_blank" rel="noreferrer">
                <Image
                  src={`/photos/gallery/${f}.jpg`}
                  alt={alt}
                  width={400}
                  height={400}
                  sizes="(max-width: 800px) 33vw, 190px"
                />
              </a>
            ))}
          </div>
          <a
            className="button light"
            href="https://www.instagram.com/hoopsnjoy/"
            target="_blank"
            rel="noreferrer"
          >
            Follow @hoopsnjoy
          </a>
        </div>
      </section>
    </>
  );
}
