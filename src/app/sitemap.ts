import type { MetadataRoute } from 'next';
import { staticRoutes, siteUrl } from '@/config/site';
import { services } from '@/content/services';
import { programmes } from '@/content/programmes';
import { publishedInsights, publishedEvents } from '@/content/publishing';
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return [
    ...staticRoutes,
    ...services.map((item) => `/services/${item.slug}`),
    ...programmes.map((item) => `/programmes/${item.slug}`),
    ...publishedInsights().map((item) => `/insights/${item.slug}`),
    ...publishedEvents().map((item) => `/events/${item.slug}`),
  ].map((path) => ({ url: new URL(path, siteUrl).href }));
}
