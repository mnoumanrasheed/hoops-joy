import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { approvedReviews, events, publicSettings } from '@/lib/public';
import { faq } from '@/lib/content';
import { ContactForm } from '@/components/forms/contact-form';
import { TrackForm } from '@/components/forms/track-form';
import { ReviewForm } from '@/components/forms/review-form';
export default async function Info({ params }: { params: Promise<{ info: string }> }) {
  const { info } = await params;
  const settings = await publicSettings();
  let title = '';
  let content: React.ReactNode = null;
  switch (info) {
    case 'about':
      title = 'The hands behind the hoops';
      content = (
        <>
          <p>
            Hoops & Joy creates personalised embroidered gifts for names and moments that matter. We make
            hoops, totes, clothing and gift boxes for customers across Pakistan.
          </p>
          <p>Our maker’s full story and portrait will be shared here once approved.</p>
          <Link className="button" href="/custom-order">
            Start a custom order
          </Link>
        </>
      );
      break;
    case 'reviews': {
      title = 'Kind words from customers';
      const reviews = await approvedReviews();
      content = reviews.length ? (
        <div className="grid cards-3">
          {reviews.map((r, i) => (
            <blockquote className="card card-body" key={i}>
              “{r.text}”<footer>— {r.displayName}</footer>
            </blockquote>
          ))}
        </div>
      ) : (
        <p>No approved reviews yet. Bought from us? Tell us how it turned out after delivery.</p>
      );
      content = (
        <>
          {content}
          <ReviewForm />
        </>
      );
      break;
    }
    case 'exhibitions': {
      title = 'Meet us in person';
      const list = await events();
      content = (
        <>
          <p>Come and see the stitching up close.</p>
          {list.length ? (
            list.map((x, i) => (
              <div key={i} className="card card-body">
                <h3>{x.title}</h3>
                <p>
                  {x.location} · {new Date(x.date).toLocaleDateString('en-PK')}
                </p>
                <p>{x.description}</p>
              </div>
            ))
          ) : (
            <p>No dates booked right now. Follow @hoopsnjoy for the next one.</p>
          )}
          <Link href="/contact">Invite us →</Link>
        </>
      );
      break;
    }
    case 'faq':
      title = 'Questions, answered';
      content = (
        <div>
          {faq.map(([q, a]) => (
            <details className="card card-body" key={q}>
              <summary>
                <strong>{q}</strong>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      );
      break;
    case 'contact':
      title = 'Say hello';
      content = (
        <>
          <p>Questions about an order, a design or a date? Send us a message.</p>
          {settings?.email && (
            <p>
              Email: <a href={'mailto:' + settings.email}>{settings.email}</a>
            </p>
          )}
          <p>
            Instagram: <a href="https://www.instagram.com/hoopsnjoy/">@hoopsnjoy</a>
          </p>
          <ContactForm />
        </>
      );
      break;
    case 'track-order':
      title = 'Where is my order?';
      content = (
        <>
          <p>Enter your order number and mobile number.</p>
          <TrackForm />
        </>
      );
      break;
    case 'delivery':
      title = 'Delivery';
      content = (
        <>
          <p>
            Orders are sent across Pakistan by courier. The shop confirms making and dispatch timing before
            your order is accepted.
          </p>
          <p>
            Delivery fees and any free delivery threshold appear on your bill after they are configured by the
            owner.
          </p>
        </>
      );
      break;
    case 'returns':
      title = 'Returns & exchanges';
      content = (
        <>
          <p>If an item arrives damaged or wrong, contact us with photos promptly so we can put it right.</p>
          <p>
            Personalised and custom items are made for you. Please review all spelling and dates carefully
            before approving the design.
          </p>
          <p>
            Full policy details are awaiting owner approval. Ask us about the applicable terms before placing
            an order.
          </p>
        </>
      );
      break;
    case 'privacy':
      title = 'Privacy';
      content = (
        <>
          <p>
            We use your contact and order details to prepare and deliver your order. Customer uploads are
            private and are not shown in public galleries.
          </p>
          <p>We do not ask for card numbers, PINs or one-time codes. WhatsApp has its own privacy policy.</p>
          <p>Contact us to request access, correction or deletion of your information.</p>
        </>
      );
      break;
    case 'terms':
      title = 'Terms';
      content = (
        <>
          <p>
            Prices are in Pakistani rupees. Creating a bill does not confirm an order or collect payment.
            Hoops & Joy confirms the order and timeline separately on WhatsApp.
          </p>
          <p>
            Check all names, dates and wording before approving personalised work. Only upload photos you have
            permission to use.
          </p>
          <p>Full terms are pending owner approval.</p>
        </>
      );
      break;
    case 'search':
      title = 'Search';
      content = (
        <form action="/shop" className="form">
          <label>
            Search hoops, totes, gifts…
            <input name="q" type="search" autoFocus />
          </label>
          <button>Search collection</button>
        </form>
      );
      break;
    default:
      notFound();
  }
  if (
    ['delivery', 'returns', 'privacy', 'terms'].includes(info) &&
    settings?.policiesApproved &&
    settings.policies?.[info]
  )
    content = <div style={{ whiteSpace: 'pre-line' }}>{settings.policies[info]}</div>;
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">Hoops & Joy</span>
          <h1>{title}</h1>
        </div>
      </header>
      <div className={'container section prose' + (info === 'about' ? ' about' : '')}>
        {info === 'about' && (
          <div className="about-photos">
            <Image
              className="about-art"
              src="/photos/gallery/stall.jpg"
              alt="Hoops and tote bags on the Hoops & Joy stall"
              width={692}
              height={692}
            />
          </div>
        )}
        <div>{content}</div>
      </div>
    </>
  );
}
