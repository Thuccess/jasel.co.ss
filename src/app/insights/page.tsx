import Link from 'next/link';
import {
  PageHero,
  Breadcrumbs,
  Section,
  EmptyState,
} from '@/components/ui/Editorial';
import { publishedInsights } from '@/content/publishing';
import { pageMetadata } from '@/config/site';
export const metadata = pageMetadata(
  'Insights',
  'Articles and perspectives from JASEL on business growth, enterprise development and professional learning.',
  '/insights',
);
export default function InsightsPage() {
  const items = publishedInsights();
  return (
    <>
      <Breadcrumbs items={[{ label: 'Insights' }]} />
      <PageHero
        eyebrow="Ideas for the journey"
        title="Business thinking, with practical purpose."
        description="Perspectives on entrepreneurship, professional development and business growth."
      />
      <Section title="From JASEL">
        {items.length ? (
          items.map((item) => (
            <article className="programme-row" key={item.slug}>
              <div>
                <p className="eyebrow">{item.category}</p>
                <h3>
                  <Link href={`/insights/${item.slug}`}>{item.title}</Link>
                </h3>
                <p>{item.summary}</p>
              </div>
            </article>
          ))
        ) : (
          <EmptyState title="Our next ideas are taking shape.">
            There are no published articles yet. Visit again for approved
            insights from JASEL, or talk to us about a business question.
          </EmptyState>
        )}
      </Section>
    </>
  );
}
