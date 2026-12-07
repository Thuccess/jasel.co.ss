import { Icon } from '@/components/ui/Icon';
import { ProgrammeFacts } from '@/components/ui/ProgrammeFacts';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { programmes, findProgramme } from '@/content/programmes';
import { findService } from '@/content/services';
import {
  PageHero,
  Breadcrumbs,
  TextList,
  ConsultationCTA,
  DetailNavigation,
} from '@/components/ui/Editorial';
import { pageMetadata } from '@/config/site';
export const dynamicParams = false;
export function generateStaticParams() {
  return programmes.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const item = findProgramme((await params).slug);
  return item
    ? pageMetadata(
        item.title,
        item.shortDescription,
        `/programmes/${item.slug}`,
      )
    : {};
}
export default async function ProgrammePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const item = findProgramme((await params).slug);
  if (!item) notFound();
  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Programmes', href: '/programmes' },
          { label: item.title },
        ]}
      />
      <PageHero
        eyebrow={`Signature programme ${item.id}`}
        title={item.title}
        description={item.shortDescription}
      >
        <Link
          className="button"
          href={`/programme-application?programme=${item.slug}`}
        >
          {item.applicationStatus === 'open'
            ? 'Apply for this programme'
            : 'Enquire about applications'}{' '}
          <Icon name="arrowUpRight" />
        </Link>
      </PageHero>
      <DetailNavigation
        items={[
          { id: 'participants', label: 'Who it is for' },
          { id: 'learning', label: 'What you will explore' },
          { id: 'outcomes', label: 'Learning aims' },
          { id: 'application-details', label: 'Application details' },
        ]}
      />
      <div className="container section detail-layout">
        <div>
          <section id="participants">
            <h2>Who it is designed for</h2>
            <p className="lead">{item.intendedParticipants}</p>
          </section>
          <section id="objectives">
            <h2>Programme objectives</h2>
            <TextList items={item.objectives} />
          </section>
          <section id="learning">
            <h2>Areas of learning</h2>
            <TextList items={item.coreTopics} />
          </section>
          <section id="outcomes">
            <h2>Development outcomes</h2>
            <p>
              These are learning aims. Individual business results are not
              guaranteed.
            </p>
            <TextList items={item.outcomes} />
          </section>
          <section id="application-details">
            <h2>Before you apply</h2>
            <details className="faq">
              <summary>When does the next programme start?</summary>
              <p>
                A schedule has not been confirmed. Use the application enquiry
                page to explore your interest with JASEL.
              </p>
            </details>
            <details className="faq">
              <summary>What are the fees and duration?</summary>
              <p>
                Fees, duration and delivery arrangements are awaiting
                confirmation. No payment is collected on this website.
              </p>
            </details>
          </section>
        </div>
        <aside className="detail-aside">
          <h2>Programme information</h2>
          <ProgrammeFacts status={item.applicationStatus} />
          <p>Contact JASEL to discuss the appropriate delivery format.</p>
          <Link
            className="text-link"
            href={`/programme-application?programme=${item.slug}`}
          >
            Application enquiry <Icon name="arrowUpRight" />
          </Link>
          <h2 className="mt-8">Related services</h2>
          {item.relatedServices.map((slug) => {
            const service = findService(slug);
            return (
              service && (
                <Link
                  className="text-link"
                  key={slug}
                  href={`/services/${slug}`}
                >
                  {service.title} <Icon name="arrowUpRight" />
                </Link>
              )
            );
          })}
        </aside>
      </div>
      <ConsultationCTA />
    </>
  );
}
