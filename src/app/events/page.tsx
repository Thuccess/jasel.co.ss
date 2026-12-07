import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';
import {
  PageHero,
  Breadcrumbs,
  Section,
  EmptyState,
} from '@/components/ui/Editorial';
import { publishedEvents } from '@/content/publishing';
import { pageMetadata } from '@/config/site';
export const metadata = pageMetadata(
  'Events and workshops',
  'Confirmed JASEL events, business workshops and opportunities to learn and connect.',
  '/events',
);
export default function EventsPage() {
  const items = publishedEvents();
  return (
    <>
      <Breadcrumbs items={[{ label: 'Events' }]} />
      <PageHero
        eyebrow="Learn. Connect. Grow."
        title="Space for your next business conversation."
        description="Confirmed workshops, learning sessions and events will appear here with their registration details."
      />
      <Section
        eyebrow="JASEL Events"
        title="Bring people and possibilities together."
        tone="blue"
      >
        <div className="split">
          <p className="lead">
            Conferences, exhibitions, business festivals, launches and
            networking events form part of JASEL’s business and professional
            services.
          </p>
          <div>
            <p>
              Planning an event? Tell us your purpose, audience, preferred
              location and timescale so we can discuss the event-management
              support you need.
            </p>
            <Link className="button" href="/contact">
              Discuss your event{' '}
              <span aria-hidden="true">
                <Icon name="arrowUpRight" />
              </span>
            </Link>
          </div>
        </div>
      </Section>
      <Section title="Events & workshops">
        {items.length ? (
          items.map((item) => (
            <article className="programme-row" key={item.slug}>
              <div>
                <h3>
                  <Link href={`/events/${item.slug}`}>{item.title}</Link>
                </h3>
                <p>{item.description}</p>
                <time dateTime={item.startsAt}>
                  {new Date(item.startsAt).toLocaleString('en-GB', {
                    timeZone: 'Africa/Juba',
                  })}{' '}
                  (Juba)
                </time>
              </div>
            </article>
          ))
        ) : (
          <EmptyState title="No confirmed events at the moment.">
            New events will be published once dates and arrangements are
            confirmed. You can enquire about training for your team in the
            meantime.
          </EmptyState>
        )}
      </Section>
    </>
  );
}
