import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';
import { PageHero, Breadcrumbs } from '@/components/ui/Editorial';
import { SubmissionForm } from '@/components/forms/SubmissionForm';
import { programmes, findProgramme } from '@/content/programmes';
import { pageMetadata } from '@/config/site';
export const metadata = pageMetadata(
  'Programme applications',
  'Review programme application availability and prepare an application for your selected JASEL programme.',
  '/programme-application',
);
export default async function ApplicationPage({
  searchParams,
}: {
  searchParams: Promise<{ programme?: string }>;
}) {
  const raw = (await searchParams).programme;
  const programme = typeof raw === 'string' ? findProgramme(raw) : undefined;
  const open = programme?.applicationStatus === 'open';
  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Programmes', href: '/programmes' },
          { label: 'Application' },
        ]}
      />
      <PageHero
        eyebrow="Programme applications"
        title="Take your interest a step further."
        description={
          programme?.title ??
          'Choose a programme to review application availability.'
        }
      />
      <div className="container section detail-layout">
        <div>
          <form
            className="application-picker"
            action="/programme-application"
            method="get"
          >
            <div className="selection-field">
              <label htmlFor="programme-picker">Choose a programme</label>
              <select
                id="programme-picker"
                name="programme"
                defaultValue={programme?.slug ?? ''}
                required
              >
                <option value="">Select your programme</option>
                {programmes.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className="button">
              Check availability{' '}
              <span aria-hidden="true">
                <Icon name="arrowUpRight" />
              </span>
            </button>
          </form>
          {!open && (
            <div className="status-note">
              {raw && !programme
                ? 'The programme in this link could not be found. '
                : ' '}
              Application availability has not been confirmed. Applications
              cannot be submitted at this time.{' '}
              <Link
                className="text-link"
                href={
                  programme
                    ? `/contact?programme=${programme.slug}`
                    : '/contact'
                }
              >
                Enquire with JASEL <Icon name="arrowUpRight" />
              </Link>
            </div>
          )}
          {programme ? (
            <SubmissionForm
              kind="programme-applications"
              selection={programme?.slug}
              disabled={!open}
            />
          ) : (
            <div className="application-empty">
              <h2>Find your next pathway.</h2>
              <p>
                Choose a programme above to review its application availability
                and next steps.
              </p>
              <Link className="text-link" href="/programmes">
                Compare our programmes <Icon name="arrowUpRight" />
              </Link>
            </div>
          )}
        </div>
        <aside className="detail-aside">
          <h2>Before applying</h2>
          <p>
            Programme dates, duration, fees and availability must be confirmed
            before applications open.
          </p>
          <p>
            An application does not guarantee admission. No fees are collected
            on this website.
          </p>
          <Link className="text-link" href="/programmes">
            Explore all programmes <Icon name="arrowUpRight" />
          </Link>
        </aside>
      </div>
    </>
  );
}
