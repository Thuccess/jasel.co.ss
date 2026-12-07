import { notFound } from 'next/navigation';
import Image from 'next/image';
import { findInsight, publishedInsights } from '@/content/publishing';
import { PageHero, Breadcrumbs, JsonLd } from '@/components/ui/Editorial';
import { pageMetadata } from '@/config/site';
export const dynamicParams = false;
export function generateStaticParams() {
  return publishedInsights().map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const item = findInsight((await params).slug);
  return item
    ? pageMetadata(item.title, item.summary, `/insights/${item.slug}`)
    : {};
}
export default async function InsightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const item = findInsight((await params).slug);
  if (!item) notFound();
  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Insights', href: '/insights' },
          { label: item.title },
        ]}
      />
      <PageHero
        eyebrow={item.category}
        title={item.title}
        description={item.summary}
      />
      <article className="container section legal-copy">
        <p>
          By {item.author} ·{' '}
          <time dateTime={item.publishedAt}>
            {new Date(item.publishedAt).toLocaleDateString('en-GB', {
              timeZone: 'Africa/Juba',
            })}
          </time>
        </p>
        {item.image && (
          <Image
            src={item.image}
            alt={item.title}
            width={1200}
            height={700}
            sizes="(max-width: 800px) 100vw, 760px"
            className="mb-8"
          />
        )}
        {item.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </article>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: item.title,
          description: item.summary,
          datePublished: item.publishedAt,
          author: { '@type': 'Person', name: item.author },
        }}
      />
    </>
  );
}
