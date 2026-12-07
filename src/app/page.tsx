import { Icon } from '@/components/ui/Icon';
import { TrainingFormats } from '@/components/ui/TrainingFormats';
import Image from 'next/image';
import {
  BusinessAreas,
  ProfileDownload,
  EnquiryFAQ,
} from '@/components/ui/CompanyProfile';
import Link from 'next/link';
import { company, audiences } from '@/content/company';
import {
  Section,
  GrowthTimeline,
  ConsultationCTA,
} from '@/components/ui/Editorial';
import { ProgrammeCatalogue } from '@/components/ui/Catalogues';
import { pageMetadata } from '@/config/site';
export const metadata = pageMetadata(
  'Business consulting and enterprise development | JASEL COMPANY',
  company.description,
  '/',
);
export default function HomePage() {
  return (
    <div className="home-page">
      <section className="editorial-hero" aria-labelledby="home-heading">
        <div className="container">
          <div className="hero-kicker">
            <span>JASEL COMPANY</span>
            <span>Juba, South Sudan / A world of possibility</span>
          </div>
          <div className="editorial-hero-grid">
            <div className="editorial-hero-copy">
              <p className="eyebrow">Strategy. Entrepreneurship. Leadership.</p>
              <h1 id="home-heading">
                <span>Building</span>
                <span>businesses.</span>
                <em>Developing leaders.</em>
                <em>Creating opportunities.</em>
              </h1>
              <p className="hero-introduction">
                Ambition is a beginning.
                <br />
                Let’s give yours a clear direction.
              </p>
              <p className="hero-description">
                Business advice, practical learning and meaningful connections
                for entrepreneurs, professionals and organizations in South
                Sudan.
              </p>
              <div className="editorial-hero-actions">
                <Link className="button" href="/book-consultation">
                  Book a consultation{' '}
                  <span aria-hidden="true">
                    <Icon name="arrowUpRight" />
                  </span>
                </Link>
                <Link className="editorial-text-link" href="/services">
                  Explore our expertise{' '}
                  <span aria-hidden="true">
                    <Icon name="arrowRight" />
                  </span>
                </Link>
              </div>
            </div>
            <figure className="editorial-hero-figure">
              <div className="editorial-hero-image">
                <Image
                  src="/images/business-team.jpg"
                  alt="Business professionals discussing strategy around a meeting table"
                  fill
                  sizes="(max-width: 760px) 100vw, 48vw"
                  priority
                />
              </div>
              <figcaption>
                <span className="figure-index" aria-hidden="true">
                  01 —
                </span>
                <div>
                  <strong>
                    Ideas become possibilities.
                    <br />
                    People make them happen.
                  </strong>
                  <span>Business & professional development</span>
                </div>
                <Link href="/about" aria-label="Get to know JASEL">
                  <Icon name="arrowUpRight" />
                </Link>
              </figcaption>
            </figure>
          </div>
          <nav className="hero-pathways" aria-label="Find your direction">
            <p>
              A place to start<span>Where do you want to go?</span>
            </p>
            <Link href="/services">
              <span>01</span>Strengthen my business{' '}
              <span aria-hidden="true">
                <Icon name="arrowUpRight" />
              </span>
            </Link>
            <Link href="/training">
              <span>02</span>Develop my skills{' '}
              <span aria-hidden="true">
                <Icon name="arrowUpRight" />
              </span>
            </Link>
            <Link href="/contact">
              <span>03</span>Build a partnership{' '}
              <span aria-hidden="true">
                <Icon name="arrowUpRight" />
              </span>
            </Link>
          </nav>
        </div>
      </section>
      <Section
        eyebrow="A practical partner for your ambition"
        title="Big ambition. A clearer way forward."
        tone="home-intro"
      >
        <div className="intro-copy">
          <p className="lead">
            From your first business idea to your next stage of growth, JASEL
            helps you make sense of the challenges ahead.
          </p>
          <p>
            Based in Malakia, Juba, we support entrepreneurs, businesses,
            organizations and young people through training, consulting,
            marketing, events and strategic partnerships.
          </p>
          <Link className="text-link" href="/about">
            Get to know JASEL <Icon name="arrowUpRight" />
          </Link>
        </div>
      </Section>
      <Section
        eyebrow="Our six business areas"
        title="Expertise for your next move."
        tone="warm"
      >
        <BusinessAreas />
      </Section>
      <Section
        eyebrow="Our leadership"
        title="Business growth starts with people."
      >
        <div className="founder-feature">
          <div className="founder-type" aria-hidden="true">
            JA<span>JASEL COMPANY</span>
          </div>
          <div>
            <p className="eyebrow">Founder & Chief Executive Officer</p>
            <h3 className="display-name">Jasmine Achok</h3>
            <p>
              Jasmine Achok is the Founder and CEO of JASEL COMPANY. Discover
              the company’s focus on business growth, entrepreneurship and
              professional development.
            </p>
            <Link className="text-link" href="/founder">
              Meet our founder <Icon name="arrowUpRight" />
            </Link>
          </div>
        </div>
      </Section>
      <Section
        eyebrow="Signature programmes"
        title="A focused space to build what comes next."
        tone="blue"
      >
        <ProgrammeCatalogue />
      </Section>
      <Section
        eyebrow="The JASEL growth method"
        title="A clear process. A shared direction."
      >
        <GrowthTimeline />
      </Section>
      <Section
        eyebrow="Who we serve"
        title="Different ambitions. A common drive to grow."
        tone="warm"
      >
        <ul className="audience-list">
          {audiences.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
      <Section
        eyebrow="Learning that fits your context"
        title="Build capabilities. Put learning into practice."
      >
        <div className="split training-feature">
          <Image
            className="editorial-image"
            src="/images/training.jpg"
            alt="Participants working together during a training session"
            width={900}
            height={700}
            sizes="(max-width: 800px) 100vw, 45vw"
          />
          <div>
            <TrainingFormats />
            <Link className="text-link" href="/training">
              Explore training formats <Icon name="arrowUpRight" />
            </Link>
          </div>
        </div>
      </Section>
      <Section
        eyebrow="From JASEL"
        title="Ideas and opportunities to connect."
        tone="warm"
      >
        <div className="split journal-grid">
          <div>
            <h3>Insights</h3>
            <p>
              Approved articles will be published here as they become available.
            </p>
            <Link className="text-link" href="/insights">
              Visit insights <Icon name="arrowUpRight" />
            </Link>
          </div>
          <div>
            <h3>Events & workshops</h3>
            <p>
              Confirmed events and registration details will appear on our
              events page.
            </p>
            <Link className="text-link" href="/events">
              Explore events <Icon name="arrowUpRight" />
            </Link>
          </div>
        </div>
      </Section>
      <Section
        eyebrow="Get to know JASEL"
        title="Purpose, people and a practical plan."
        tone="blue"
      >
        <ProfileDownload />
      </Section>
      <Section eyebrow="Before we begin" title="Your questions, answered.">
        <EnquiryFAQ />
      </Section>
      <ConsultationCTA />
    </div>
  );
}
