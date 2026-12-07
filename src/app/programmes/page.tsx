import {
  PageHero,
  Breadcrumbs,
  Section,
  ConsultationCTA,
} from '@/components/ui/Editorial';
import { ProgrammeCatalogue } from '@/components/ui/Catalogues';
import { pageMetadata } from '@/config/site';
export const metadata = pageMetadata(
  'Signature programmes',
  'Explore JASEL’s five signature programmes for entrepreneurs, businesses and corporate teams.',
  '/programmes',
);
export default function ProgrammesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Programmes' }]} />
      <PageHero
        eyebrow="Signature programmes"
        title="Your next stage deserves a focused approach."
        description="Explore business growth, startup development, digital marketing, youth entrepreneurship and corporate leadership."
      />
      <Section title="Five pathways for development.">
        <p className="status-note">
          Programme schedules, duration, fees and application availability are
          awaiting confirmation. Explore each programme and enquire about your
          interests.
        </p>
        <ProgrammeCatalogue interactive />
      </Section>
      <ConsultationCTA />
    </>
  );
}
