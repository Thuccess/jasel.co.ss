import type { MetadataRoute } from 'next';
import { siteUrl } from '@/config/site';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      ...(siteUrl ? { allow: '/', disallow: ['/api/'] } : { disallow: '/' }),
    },
    ...(siteUrl ? { sitemap: new URL('/sitemap.xml', siteUrl).href } : {}),
  };
}
