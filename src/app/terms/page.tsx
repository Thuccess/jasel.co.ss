import Link from 'next/link';
import { PageHero, Breadcrumbs } from '@/components/ui/Editorial';
import { pageMetadata } from '@/config/site';
export const metadata = pageMetadata(
  'Website terms',
  'Terms for using JASEL’s website, making enquiries and reviewing programme information.',
  '/terms',
);
export default function TermsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Terms' }]} />
      <PageHero
        eyebrow="Using this website"
        title="Website terms"
        description="Please review these terms when exploring services or submitting an enquiry."
      />
      <div className="container section legal-copy">
        <h2>Website information</h2>
        <p>
          The website introduces JASEL COMPANY’s services and signature
          programmes. It does not constitute an offer of a confirmed service
          engagement, programme place or event reservation.
        </p>
        <h2>Requests and arrangements</h2>
        <p>
          A consultation submission is a request. Scope, availability, timing,
          fees and other arrangements must be agreed separately. A programme
          application does not guarantee admission. The website does not collect
          payments.
        </p>
        <h2>Programme and event availability</h2>
        <p>
          Where schedules, fees or application status are unconfirmed, they are
          identified as such. Rely on separately confirmed arrangements before
          making travel or business commitments.
        </p>
        <h2>Responsible use</h2>
        <p>
          Provide accurate information relevant to your request. Do not send
          unlawful content, attempt to access private systems, interfere with
          the website or use forms for unsolicited promotions.
        </p>
        <h2>Learning and business outcomes</h2>
        <p>
          Services and programmes support business and professional development.
          Specific commercial, financial or employment outcomes are not
          guaranteed.
        </p>
        <h2>Questions</h2>
        <p>
          For questions about these terms or a potential engagement, use the{' '}
          <Link href="/contact">contact page</Link>. Any service agreement will
          set out its own confirmed terms.
        </p>
      </div>
    </>
  );
}
