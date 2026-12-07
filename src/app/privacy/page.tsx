import Link from 'next/link';
import { PageHero, Breadcrumbs } from '@/components/ui/Editorial';
import { pageMetadata } from '@/config/site';
export const metadata = pageMetadata(
  'Privacy notice',
  'How information submitted through the JASEL website is used and what to consider before submitting personal information.',
  '/privacy',
);
export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Privacy' }]} />
      <PageHero
        eyebrow="Your information"
        title="Privacy notice"
        description="This notice describes the website’s enquiry workflows. Please read it before sharing personal information."
      />
      <div className="container section legal-copy">
        <h2>Information you choose to share</h2>
        <p>
          Forms ask for contact details and information relevant to your
          enquiry, consultation request or programme application. Optional
          fields are identified. Please do not include identity documents,
          payment information, medical information or confidential financial
          records.
        </p>
        <h2>How information is used</h2>
        <p>
          Information is used to review and respond to the request you submit,
          discuss relevant services and make arrangements with you. A request
          does not confirm an appointment, programme place or newsletter
          subscription.
        </p>
        <h2>Storage and service providers</h2>
        <p>
          Submissions can be accepted only when secure server-side storage and
          abuse protection are configured. If a service is unavailable, the
          website displays an error rather than claiming receipt. Configured
          service providers may process information to store requests and
          deliver notifications.
        </p>
        <p>
          Private submissions are not stored in your browser’s local storage.
          Hosting providers may process technical request information for
          delivery, reliability and abuse prevention.
        </p>
        <h2>Consent and updates</h2>
        <p>
          The acknowledgement on a form records your agreement to use your
          information for that request. Newsletter delivery requires separate
          subscription confirmation. Newsletter registration is currently
          unavailable.
        </p>
        <h2>Access, correction and deletion</h2>
        <p>
          You may ask JASEL about information you have submitted, request a
          correction or ask for deletion through the{' '}
          <Link href="/contact">contact page</Link>. Do not send more personal
          information than needed to identify your request.
        </p>
        <h2>Operational details</h2>
        <p>
          The company must confirm the applicable retention period, data
          processors and privacy contact before online data collection is
          enabled. This website does not use advertising cookies or analytics
          scripts.
        </p>
      </div>
    </>
  );
}
