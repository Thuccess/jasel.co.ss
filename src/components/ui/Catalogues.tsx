import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';
import Image from 'next/image';
import { services } from '@/content/services';
import { programmes } from '@/content/programmes';
import { CatalogueExplorer } from './CatalogueExplorer';
const serviceIcons = [
  'M4 17l6-6 4 4 6-10M14 5h6v6M4 21h16',
  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  'M3 11v4h4l10 5V6L7 11H3M7 15l2 6h3M21 9v8',
  'M12 3v4M3 12h4M17 12h4M6 6l3 3M18 6l-3 3M8 13a4 4 0 1 1 8 0c0 2-2 3-2 5h-4c0-2-2-3-2-5M10 21h4',
  'M3 4h18v12H3V4M8 21l4-5 4 5M7 12l3-3 3 2 4-4',
  'M3 21h18M6 17v-5M12 17V8M18 17V3',
];
export function ServiceIndex({
  interactive = false,
}: {
  interactive?: boolean;
}) {
  const cards = services.map((item, index) => (
    <Link className="index-row" href={`/services/${item.slug}`} key={item.slug}>
      <div className="service-card-top">
        <span className="service-icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={serviceIcons[index]} />
          </svg>
        </span>
        <span className="index-number">{item.id}</span>
      </div>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <span className="service-card-link">
        Explore service{' '}
        <span className="arrow" aria-hidden="true">
          <Icon name="arrowUpRight" />
        </span>
      </span>
    </Link>
  ));
  if (interactive) {
    const groups: Record<string, string> = {
      'business-consulting': 'strategy',
      'entrepreneurship-development': 'strategy',
      'coaching-mentorship': 'learning',
      'corporate-training': 'learning',
      'digital-marketing': 'marketing',
      'sales-growth': 'marketing',
    };
    return (
      <CatalogueExplorer
        kind="services"
        gridClass="service-index"
        categories={[
          { id: 'strategy', label: 'Strategy & enterprise' },
          { id: 'learning', label: 'Coaching & training' },
          { id: 'marketing', label: 'Marketing & sales' },
        ]}
        entries={services.map((item, index) => ({
          id: item.slug,
          categories: [groups[item.slug]],
          searchText: `${item.title} ${item.summary} ${item.solutions.join(' ')} ${item.targetAudiences.join(' ')}`,
          content: cards[index],
        }))}
      />
    );
  }
  return <div className="service-index">{cards}</div>;
}
export function ProgrammeCatalogue({
  interactive = false,
}: {
  interactive?: boolean;
}) {
  const cards = programmes.map((item, index) => (
    <article
      className={`programme-row ${index === 0 ? 'programme-featured' : ''}`}
      key={item.slug}
    >
      {index === 0 && (
        <div className="programme-cover">
          <Image
            src="/images/programme.jpg"
            alt="Professionals collaborating on business development"
            fill
            sizes="(max-width: 760px) 100vw, 34vw"
          />
          <span>Make your next move.</span>
        </div>
      )}
      <div className="programme-card-body">
        <span className="index-number">{item.id}</span>
        <span
          className={`availability-badge ${item.applicationStatus === 'open' ? 'is-open' : ''}`}
        >
          <span aria-hidden="true" />
          {item.applicationStatus === 'open'
            ? 'Applications open'
            : item.applicationStatus === 'closed'
              ? 'Applications closed'
              : 'Intake to be confirmed'}
        </span>
        <div>
          <h3>
            <Link href={`/programmes/${item.slug}`}>{item.title}</Link>
          </h3>
          <p>{item.shortDescription}</p>
          <p className="muted">
            For{' '}
            {item.intendedParticipants.charAt(0).toLowerCase() +
              item.intendedParticipants.slice(1)}
          </p>
        </div>
        <Link className="text-link" href={`/programmes/${item.slug}`}>
          Explore programme <Icon name="arrowUpRight" />
        </Link>
      </div>
    </article>
  ));
  if (interactive) {
    const groups: Record<string, string[]> = {
      'business-growth-accelerator': ['business'],
      'startup-to-success': ['starting'],
      'social-media-to-sales': ['business', 'teams'],
      'young-entrepreneurs': ['starting'],
      'corporate-growth-leadership': ['teams'],
    };
    return (
      <CatalogueExplorer
        kind="programmes"
        gridClass="programme-index"
        categories={[
          { id: 'starting', label: 'Starting out' },
          { id: 'business', label: 'Growing a business' },
          { id: 'teams', label: 'Developing a team' },
        ]}
        entries={programmes.map((item, index) => ({
          id: item.slug,
          categories: groups[item.slug] ?? [],
          searchText: `${item.title} ${item.shortDescription} ${item.intendedParticipants} ${item.coreTopics.join(' ')}`,
          content: cards[index],
        }))}
      />
    );
  }
  return <div className="programme-index">{cards}</div>;
}
