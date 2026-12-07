import { notFound } from 'next/navigation';
import { findEvent, publishedEvents } from '@/content/publishing';
import { SubmissionForm } from '@/components/forms/SubmissionForm';
import {
  PageHero,
  Breadcrumbs,
  TextList,
  JsonLd,
} from '@/components/ui/Editorial';
import { pageMetadata } from '@/config/site';
import { registrationAvailability } from '@/lib/services/events';
export const dynamicParams = false;
export const dynamic = 'force-dynamic';
export function generateStaticParams() {
  return publishedEvents().map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const item = findEvent((await params).slug);
  return item
    ? pageMetadata(item.title, item.description, `/events/${item.slug}`)
    : {};
}
export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const item = findEvent((await params).slug);
  if (!item) notFound();
  const open = registrationAvailability(item) === 'open';
  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Events', href: '/events' }, { label: item.title }]}
      />
      <PageHero
        eyebrow="JASEL event"
        title={item.title}
        description={item.description}
      />
      <div className="container section detail-layout">
        <div>
          <h2>Event details</h2>
          <p>
            <time dateTime={item.startsAt}>
              {new Date(item.startsAt).toLocaleString('en-GB', {
                timeZone: 'Africa/Juba',
              })}{' '}
              (Juba)
            </time>
          </p>
          <p>
            {item.location} · {item.format}
          </p>
          <TextList items={item.requirements} />
          <h2 className="mt-8">Registration</h2>
          {open ? (
            <SubmissionForm kind="event-registrations" selection={item.slug} />
          ) : (
            <p className="status-note">
              Registration is unavailable for this event.
            </p>
          )}
        </div>
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Event',
          name: item.title,
          description: item.description,
          startDate: item.startsAt,
          location: { '@type': 'Place', name: item.location },
          organizer: { '@type': 'Organization', name: 'JASEL COMPANY' },
        }}
      />
    </>
  );
}
