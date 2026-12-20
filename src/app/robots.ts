import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/bill', '/checkout', '/cart'] }],
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://hoopsnjoy.com'}/sitemap.xml`,
  };
}
