import { PageHero, Breadcrumbs } from '@/components/ui/Editorial';
import { SubmissionForm } from '@/components/forms/SubmissionForm';
import { findService } from '@/content/services';
import { pageMetadata } from '@/config/site';
export const metadata = pageMetadata(
  'Request a consultation',
  'Describe your business challenge and request a consultation with JASEL. Appointment arrangements are confirmed separately.',
  '/book-consultation',
);
export default async function ConsultationPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const raw = (await searchParams).service;
  const service = typeof raw === 'string' ? findService(raw) : undefined;
  return (
    <>
      <Breadcrumbs items={[{ label: 'Request a consultation' }]} />
      <PageHero
        eyebrow="Your next step"
        title="Let’s understand your business."
        description="Share your priorities and preferred format. This is a consultation request; an appointment is only confirmed after separate arrangements."
      />
      <div className="container section detail-layout">
        <SubmissionForm kind="consultations" selection={service?.slug} />
        <aside className="detail-aside">
          <h2>How it works</h2>
          <ol>
            <li>Describe your business and main challenge.</li>
            <li>Choose the service and format you are interested in.</li>
            <li>Submit your request for review.</li>
            <li>Discuss availability and agree the scope separately.</li>
          </ol>
          <p>No appointment or payment is confirmed through this form.</p>
        </aside>
      </div>
    </>
  );
}
