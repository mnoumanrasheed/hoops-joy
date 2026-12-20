import type { Metadata, Viewport } from 'next';
import { Amiri, Figtree, Gloock, Great_Vibes, Noto_Nastaliq_Urdu } from 'next/font/google';
import './globals.css';
import { SiteChrome } from '@/components/layout/site-chrome';

const body = Figtree({ subsets: ['latin'], variable: '--font-body' });
const display = Gloock({ subsets: ['latin'], weight: '400', variable: '--font-display' });
const script = Great_Vibes({ subsets: ['latin'], weight: '400', variable: '--font-script' });
const urdu = Noto_Nastaliq_Urdu({ subsets: ['arabic'], variable: '--font-urdu', preload: false });
const arabic = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-arabic',
  preload: false,
});

export const metadata: Metadata = {
  title: { default: 'Hoops & Joy: Hand-Embroidered Gifts in Pakistan', template: '%s, Hoops & Joy' },
  description:
    'Personalised embroidery hoops, tote bags, clothing and gift boxes, stitched by hand and delivered across Pakistan.',
  robots: { index: true },
  icons: { icon: '/logo.png', apple: '/logo.png' },
};
export const viewport: Viewport = { themeColor: '#34112b' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={[body, display, script, urdu, arabic].map((f) => f.variable).join(' ')}
      data-scroll-behavior="smooth"
    >
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
