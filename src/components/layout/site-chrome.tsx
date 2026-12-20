'use client';
import { usePathname } from 'next/navigation';
import { Footer } from './footer';
import { Header } from './header';
import { WhatsAppButton } from './whatsapp-button';

/** Storefront header and footer. Admin pages bring their own layout. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path.startsWith('/admin')) return <>{children}</>;
  const quietPage = ['/cart', '/checkout'].includes(path) || path.startsWith('/bill/');
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      {!quietPage && <WhatsAppButton />}
    </>
  );
}
