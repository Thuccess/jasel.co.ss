import { Icon } from '@/components/ui/Icon';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { services, findService } from '@/content/services';
import { findProgramme } from '@/content/programmes';
import {
  PageHero,
  Breadcrumbs,
  ConsultationCTA,
  TextList,
  GrowthTimeline,
  Section,
  JsonLd,
  DetailNavigation,
} from '@/components/ui/Editorial';
import { pageMetadata } from '@/config/site';
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const item = findService((await params).slug);
  return item
    ? pageMetadata(item.title, item.summary, `/services/${item.slug}`)
    : {};
}
export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const item = findService((await params).slug);
  if (!item) notFound();
  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Services', href: '/services' },
          { label: item.title },
        ]}
      />
      <PageHero
        eyebrow={`Service ${item.id}`}
        title={item.title}
        description={item.introduction}
      >
        <Link
          className="button"
          href={`/book-consultation?service=${item.slug}`}
        >
          Discuss this service <Icon name="arrowUpRight" />
        </Link>
      </PageHero>
      <DetailNavigation
        items={[
          { id: 'challenges', label: 'Your priorities' },
          { id: 'support', label: 'Our support' },
          { id: 'deliverables', label: 'What to expect' },
          { id: 'questions', label: 'Questions' },
        ]}
      />
      <div className="container section detail-layout">
        <div>
          <section id="challenges">
            <h2>Challenges we can explore together</h2>
            <TextList items={item.businessChallenges} />
          </section>
          <section id="support">
            <h2>Where we focus</h2>
            <TextList items={item.solutions} />
          </section>
          <section id="deliverables">
            <h2>What an engagement can include</h2>
            <p>
              Specific deliverables and scope are agreed after an initial
              discussion.
            </p>
            <TextList items={item.deliverables} />
          </section>
          <section id="value">
            <h2>The value we work towards</h2>
            <p>{item.expectedValue}</p>
          </section>
          <section id="questions">
            <h2>Your questions</h2>
            {item.faqs.map((faq) => (
              <details className="faq" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </section>
        </div>
        <aside className="detail-aside">
          <h2>Who this is for</h2>
          <TextList items={item.targetAudiences} />
          <h2 className="mt-8">Delivery options</h2>
          <TextList items={item.deliveryFormats} />
          <h2 className="mt-8">Related programmes</h2>
          {item.relatedProgrammes.map((slug) => {
            const programme = findProgramme(slug);
            return (
              programme && (
                <Link
                  className="text-link"
                  key={slug}
                  href={`/programmes/${slug}`}
                >
                  {programme.title} <Icon name="arrowUpRight" />
                </Link>
              )
            );
          })}
        </aside>
      </div>
      <Section
        eyebrow="Our shared process"
        title="From understanding to growth."
        tone="warm"
      >
        <GrowthTimeline />
      </Section>
      <ConsultationCTA />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: item.title,
          description: item.introduction,
          provider: { '@type': 'Organization', name: 'JASEL COMPANY' },
          areaServed: 'South Sudan',
        }}
      />
    </>
  );
}
