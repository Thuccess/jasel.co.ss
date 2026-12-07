import {
  PageHero,
  Breadcrumbs,
  Section,
  ConsultationCTA,
} from '@/components/ui/Editorial';
import { BusinessAreas } from '@/components/ui/CompanyProfile';
import { ServiceIndex } from '@/components/ui/Catalogues';
import { pageMetadata } from '@/config/site';
export const metadata = pageMetadata(
  'Our services',
  'Explore JASEL Academy, Business Consulting, Events, Marketing, Projects and Business Network.',
  '/services',
);
export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Services' }]} />
      <PageHero
        eyebrow="Our expertise"
        title="Support for the business you are building."
        description="Training, consulting, events, marketing, project delivery and business networks. Connected support for your next stage."
      />
      <Section
        eyebrow="What JASEL does"
        title="Six areas. Shared ambition."
        tone="blue"
      >
        <BusinessAreas />
      </Section>
      <Section eyebrow="Specialist support" title="Find your starting point.">
        <ServiceIndex interactive />
      </Section>
      <ConsultationCTA />
    </>
  );
}
