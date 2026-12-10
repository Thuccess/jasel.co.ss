import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';
import { FounderPortrait } from '@/components/ui/FounderPortrait';
import {
  PageHero,
  Breadcrumbs,
  Section,
  ConsultationCTA,
  TextList,
  DetailNavigation,
} from '@/components/ui/Editorial';
import {
  BusinessAreas,
  MissionVision,
  ProjectProcess,
  CompanyDirection,
  OperatingRhythm,
  OrganizationStructure,
  ProfileDownload,
} from '@/components/ui/CompanyProfile';
import { audiences, company, founder } from '@/content/company';
import { pageMetadata } from '@/config/site';
export const metadata = pageMetadata(
  'About JASEL',
  'Meet JASEL COMPANY, a business consulting, entrepreneurship and professional development company based in Malakia, Juba.',
  '/about',
);
export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'About' }]} />
      <PageHero
        eyebrow="About JASEL"
        title="Business ambition, with a practical way forward."
        description="A South Sudanese business development and professional services company, based in Malakia, Juba."
      />
      <DetailNavigation
        items={[
          { id: 'purpose', label: 'Our purpose' },
          { id: 'business-areas', label: 'Business areas' },
          { id: 'delivery', label: 'How we work' },
          { id: 'direction', label: 'Our direction' },
          { id: 'profile', label: 'Company profile' },
        ]}
      />
      <Section eyebrow="Our focus" title={company.tagline}>
        <div className="split">
          <p className="lead">
            JASEL supports entrepreneurs, businesses, organizations and young
            people through entrepreneurship development, professional training,
            event management, marketing, business strategy and leadership
            development.
          </p>
          <div>
            <p>
              We are a platform where business ideas become practical
              businesses, entrepreneurs gain skills and networks, and
              organizations receive strategic and event-management support.
            </p>
            <p>
              We agree the scope of each engagement before work begins. This
              gives both sides a shared direction for support and a basis for
              reviewing progress.
            </p>
          </div>
        </div>
      </Section>
      <div id="purpose">
        <Section
          eyebrow="Our purpose"
          title="Opportunity starts with people."
          tone="blue"
        >
          <MissionVision />
        </Section>
      </div>
      <Section
        eyebrow="Who we serve"
        title="Built around people and organizations."
        tone="warm"
      >
        <TextList items={audiences} />
      </Section>
      <div id="delivery">
        <Section eyebrow="How we work" title="From opportunity to follow-up.">
          <ProjectProcess />
        </Section>
      </div>
      <Section
        eyebrow="Our operating rhythm"
        title="Consistent delivery. Regular review."
        tone="warm"
      >
        <OperatingRhythm />
      </Section>
      <div id="business-areas">
        <Section
          eyebrow="Our six business areas"
          title="Connected support for your next stage."
          tone="blue"
        >
          <BusinessAreas />
        </Section>
      </div>
      <Section eyebrow="Leadership" title="Meet Jasmine Achok.">
        <div className="founder-feature">
          <FounderPortrait />
          <div>
            <p className="lead">{founder.title}</p>
            <p>{founder.role} — JASEL Company</p>
            <p>{founder.bio}</p>
            <Link className="text-link" href="/founder">
              Explore our leadership <Icon name="arrowUpRight" />
            </Link>
          </div>
        </div>
      </Section>
      <Section
        eyebrow="Organizational structure"
        title="People connected by purpose."
        tone="warm"
      >
        <OrganizationStructure />
      </Section>
      <div id="direction">
        <Section eyebrow="Our direction" title="A focused first year.">
          <CompanyDirection />
        </Section>
      </div>
      <div id="profile">
        <Section
          eyebrow="Explore the full picture"
          title="Our company profile."
          tone="blue"
        >
          <ProfileDownload />
        </Section>
      </div>
      <ConsultationCTA />
    </>
  );
}
