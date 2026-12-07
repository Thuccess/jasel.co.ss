export interface Insight {
  slug: string;
  title: string;
  summary: string;
  body: string[];
  author: string;
  category: string;
  publishedAt: string;
  image?: string;
  status: 'draft' | 'published';
}
export interface CompanyEvent {
  slug: string;
  title: string;
  description: string;
  startsAt: string;
  location: string;
  format: string;
  registrationStatus: 'open' | 'closed';
  capacity?: number;
  requirements: string[];
  status: 'draft' | 'published';
}
// Only add content after business approval. Prototype articles and events are unverified.
export const insights: Insight[] = [];
export const events: CompanyEvent[] = [];
export const publishedInsights = () =>
  insights.filter((item) => item.status === 'published');
export const publishedEvents = () =>
  events.filter((item) => item.status === 'published');
export const findInsight = (slug: string) =>
  publishedInsights().find((item) => item.slug === slug);
export const findEvent = (slug: string) =>
  publishedEvents().find((item) => item.slug === slug);
