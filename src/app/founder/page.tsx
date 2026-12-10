import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';
import { FounderPortrait } from '@/components/ui/FounderPortrait';
import { founder, organizationFunctions } from '@/content/company';
import {
  PageHero,
  Breadcrumbs,
  Section,
  ConsultationCTA,
  JsonLd,
} from '@/components/ui/Editorial';
import { pageMetadata, siteUrl } from '@/config/site';
export const metadata = pageMetadata(
  'Jasmine Achok — Founder and CEO',
  `${founder.name}, ${founder.title} and Founder & CEO of JASEL COMPANY in ${founder.location}. ${founder.bio}`,
  '/founder',
);
export default function FounderPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: 'About', href: '/about' }, { label: 'Founder & CEO' }]}
      />
      <PageHero
        eyebrow="Our leadership"
        title={founder.name}
        description="Founder & Chief Executive Officer · JASEL COMPANY"
      />
      <Section title={founder.title}>
        <div className="founder-feature">
          <FounderPortrait priority />
          <div>
            <p className="eyebrow">{founder.role} — JASEL Company</p>
            <p className="lead">{founder.bio}</p>
            <p className="icon-detail">
              <Icon name="location" /> Based in {founder.location}.
            </p>
            <div className="founder-focus">
              <p className="eyebrow">Areas of focus</p>
              <ul>
                {founder.focusAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
            <p>
              Jasmine provides overall leadership for vision, strategy, business
              development, partnerships, financial growth, corporate
              relationships, major projects, team leadership and brand
              development.
            </p>
            <p>
              To discuss a business challenge, a training need or a potential
              collaboration, start a conversation with JASEL.
            </p>
            <Link className="text-link" href="/book-consultation">
              Discuss your business goals <Icon name="arrowUpRight" />
            </Link>
          </div>
        </div>
      </Section>
      <Section
        eyebrow="Organizational structure"
        title="Connected functions. Shared direction."
        tone="blue"
      >
        <p className="lead">
          The company profile sets out a Board / Advisory Board, the Chief
          Executive Officer and six management functions.
        </p>
        <ul className="audience-list">
          {organizationFunctions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
      <ConsultationCTA />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: founder.name,
          jobTitle: [founder.role, founder.title],
          description: founder.bio,
          image: siteUrl
            ? new URL(founder.portrait, siteUrl).href
            : founder.portrait,
          knowsAbout: founder.focusAreas,
          homeLocation: {
            '@type': 'Place',
            name: founder.location,
          },
          worksFor: { '@type': 'Organization', name: 'JASEL COMPANY' },
        }}
      />
    </>
  );
}
