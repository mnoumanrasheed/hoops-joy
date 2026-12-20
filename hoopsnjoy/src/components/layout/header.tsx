'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { categories, occasions } from '@/lib/catalogue';
import { Brand } from './brand';

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  useEffect(() => {
    const update = () => {
      try {
        setCount(
          JSON.parse(localStorage.getItem('hj_cart_v1') || '[]').reduce(
            (n: number, i: { quantity: number }) => n + i.quantity,
            0,
          ),
        );
      } catch {
        setCount(0);
      }
    };
    update();
    window.addEventListener('storage', update);
    window.addEventListener('hj-cart', update);
    return () => {
      window.removeEventListener('storage', update);
      window.removeEventListener('hj-cart', update);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);
  const close = () => {
    setOpen(false);
    (document.activeElement as HTMLElement | null)?.blur();
  };
  const current = (href: string) =>
    path === href || path.startsWith(href + '/') ? ('page' as const) : undefined;
  return (
    <>
      <div className="announcement">
        Handmade to order in Pakistan{' '}
        <em>
          <span>✿</span> Sewing Happiness, Delivering with Love
        </em>
      </div>
      <header className="header">
        <div className="container header-inner">
          <button
            className="icon-button menu-button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
          <Brand />
          <nav className={'nav' + (open ? ' open' : '')} aria-label="Main navigation">
            <div className="has-menu">
              <Link href="/shop" aria-current={current('/shop')} onClick={close}>
                Shop <ChevronDown size={15} aria-hidden />
              </Link>
              <div className="menu">
                {categories.map((c) => (
                  <Link key={c.slug} href={'/shop/' + c.slug} onClick={close}>
                    {c.title}
                  </Link>
                ))}
              </div>
            </div>
            <div className="has-menu">
              <Link href="/occasion/wedding" aria-current={current('/occasion')} onClick={close}>
                Occasions <ChevronDown size={15} aria-hidden />
              </Link>
              <div className="menu wide">
                {occasions.map(([slug, title]) => (
                  <Link key={slug} href={'/occasion/' + slug} onClick={close}>
                    {title}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              className="nav-highlight"
              href="/custom-order"
              aria-current={current('/custom-order')}
              onClick={close}
            >
              Custom Order
            </Link>
            <Link href="/about" aria-current={current('/about')} onClick={close}>
              About
            </Link>
            <Link href="/contact" aria-current={current('/contact')} onClick={close}>
              Contact
            </Link>
          </nav>
          <div className="header-actions">
            <Link className="icon-button" href="/search" aria-label="Search">
              <Search size={21} />
            </Link>
            <Link className="icon-button" href="/cart" aria-label={`Cart, ${count} items`}>
              <ShoppingBag size={21} />
              {count > 0 && <b>{count}</b>}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
