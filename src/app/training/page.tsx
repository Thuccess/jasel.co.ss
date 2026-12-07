import { Icon } from '@/components/ui/Icon';
import { TrainingFormats } from '@/components/ui/TrainingFormats';
import Image from 'next/image';
import Link from 'next/link';
import {
  PageHero,
  Breadcrumbs,
  Section,
  ConsultationCTA,
} from '@/components/ui/Editorial';
import { ProgrammeCatalogue } from '@/components/ui/Catalogues';
import { pageMetadata } from '@/config/site';
export const metadata = pageMetadata(
  'Training and workshops',
  'Explore private coaching, group mentorship, in-person workshops, online classes and corporate training with JASEL.',
  '/training',
);
export default function TrainingPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Training' }]} />
      <PageHero
        eyebrow="Training & capacity building"
        title="Learning for the work ahead."
        description="Practical development for entrepreneurs, professionals and teams. Start with your learning needs; explore the format that fits."
      />
      <Section
        eyebrow="JASEL Academy"
        title="Entrepreneurship. Leadership. Professional growth."
        tone="blue"
      >
        <div className="split">
          <p className="lead">
            Our Academy brings entrepreneurship, leadership and professional
            training into one area of JASEL’s work.
          </p>
          <p>
            Whether you are developing a business idea, strengthening your
            professional skills or building a team’s capabilities, start with
            the learning outcome you want to achieve. Explore the delivery
            formats and programmes below.
          </p>
        </div>
      </Section>
      <Section title="Five ways to build your capabilities.">
        <div className="split">
          <Image
            className="editorial-image"
            src="/images/training.jpg"
            alt="A collaborative professional training session"
            width={900}
            height={700}
          />
          <div>
            <TrainingFormats />
          </div>
        </div>
      </Section>
      <Section title="Shape the right learning discussion." tone="warm">
        <div className="split">
          <p className="lead">
            Tell us who the training is for, the challenges participants face
            and the skills you want to develop.
          </p>
          <div>
            <p>
              We welcome enquiries from businesses, NGOs, universities, youth
              groups and women-led enterprises. Dates, location, group size and
              fees are confirmed through discussion.
            </p>
            <Link
              className="button"
              href="/book-consultation?service=corporate-training"
            >
              Enquire about training <Icon name="arrowUpRight" />
            </Link>
          </div>
        </div>
      </Section>
      <Section title="Explore our signature programmes.">
        <ProgrammeCatalogue />
      </Section>
      <ConsultationCTA />
    </>
  );
}
