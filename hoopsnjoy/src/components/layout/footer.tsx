import Link from 'next/link';
import { categories } from '@/lib/catalogue';
import { Brand } from './brand';
import { NewsletterForm } from './newsletter-form';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>Sewing Happiness, Delivering with Love</p>
            <NewsletterForm />
          </div>
          <div>
            <h3>Shop</h3>
            {categories.map((c) => (
              <Link key={c.slug} href={'/shop/' + c.slug}>
                {c.title}
              </Link>
            ))}
            <Link href="/custom-order">Custom Order</Link>
          </div>
          <div>
            <h3>Help</h3>
            {[
              ['FAQ', 'faq'],
              ['Track Your Order', 'track-order'],
              ['Delivery', 'delivery'],
              ['Returns & Exchanges', 'returns'],
              ['Contact', 'contact'],
            ].map(([name, slug]) => (
              <Link key={slug} href={'/' + slug}>
                {name}
              </Link>
            ))}
          </div>
          <div>
            <h3>Hoops &amp; Joy</h3>
            {[
              ['About', 'about'],
              ['Reviews', 'reviews'],
              ['Exhibitions', 'exhibitions'],
            ].map(([name, slug]) => (
              <Link key={slug} href={'/' + slug}>
                {name}
              </Link>
            ))}
            <a href="https://www.instagram.com/hoopsnjoy/" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Hoops &amp; Joy Embroidery. All rights reserved.</span>
          <span>
            <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
