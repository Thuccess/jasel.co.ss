import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';
import { organizationFunctions } from '@/content/company';
import {
  PageHero,
  Breadcrumbs,
  Section,
  ConsultationCTA,
  JsonLd,
} from '@/components/ui/Editorial';
import { pageMetadata } from '@/config/site';
export const metadata = pageMetadata(
  'Jasmine Achok — Founder and CEO',
  'Meet Jasmine Achok, Founder and Chief Executive Officer of JASEL COMPANY in Juba, South Sudan.',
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
        title="Jasmine Achok"
        description="Founder & Chief Executive Officer · JASEL COMPANY"
      />
      <Section title="Leadership with a focus on business development.">
        <div className="founder-feature">
          <div className="founder-type" aria-hidden="true">
            JA<span>FOUNDER & CEO</span>
          </div>
          <div>
            <p className="lead">
              Jasmine Achok is the Founder and Chief Executive Officer of JASEL
              COMPANY, based in Malakia, Juba, South Sudan.
            </p>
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
            <Link className="text-link" href="/contact">
              Discuss a collaboration <Icon name="arrowUpRight" />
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
          name: 'Jasmine Achok',
          jobTitle: 'Founder and Chief Executive Officer',
          worksFor: { '@type': 'Organization', name: 'JASEL COMPANY' },
        }}
      />
    </>
  );
}
