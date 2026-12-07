import type { Metadata } from 'next';
import { company } from '@/content/company';
function configuredUrl(): URL | undefined {
  const value = process.env.SITE_URL;
  if (!value) return undefined;
  const url = new URL(value);
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  )
    throw new Error('SITE_URL must be an HTTPS origin');
  return url;
}
export const siteUrl = configuredUrl();
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: siteUrl ? { canonical: new URL(path, siteUrl) } : undefined,
    openGraph: {
      title: `${title} | ${company.name}`,
      description,
      type: 'website',
      ...(siteUrl ? { url: new URL(path, siteUrl) } : {}),
      images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/opengraph-image'],
    },
  };
}
export const staticRoutes = [
  '/',
  '/about',
  '/founder',
  '/services',
  '/programmes',
  '/training',
  '/insights',
  '/events',
  '/contact',
  '/book-consultation',
  '/programme-application',
  '/privacy',
  '/terms',
  '/accessibility',
];
