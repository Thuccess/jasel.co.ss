import { contact } from '@/config/contact';
import { PageHero, Breadcrumbs, Section } from '@/components/ui/Editorial';
import { EnquiryFAQ } from '@/components/ui/CompanyProfile';
import { SubmissionForm } from '@/components/forms/SubmissionForm';
import { pageMetadata } from '@/config/site';
import { findProgramme } from '@/content/programmes';
import { Icon } from '@/components/ui/Icon';
export const metadata = pageMetadata(
  'Contact JASEL',
  'Start a conversation with JASEL COMPANY about business support, training or collaboration in Juba, South Sudan.',
  '/contact',
);
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ programme?: string }>;
}) {
  const selected = (await searchParams).programme;
  const programme =
    typeof selected === 'string' ? findProgramme(selected) : undefined;
  return (
    <>
      <Breadcrumbs items={[{ label: 'Contact' }]} />
      <PageHero
        eyebrow="Start a conversation"
        title="What are you working towards?"
        description="Tell us about your business, your goals or the support you are looking for."
      />
      <div className="container section detail-layout">
        <SubmissionForm
          kind="contact"
          initialSubject={
            programme ? `Programme enquiry: ${programme.title}` : ''
          }
        />
        <aside className="detail-aside">
          <h2>Find us in Juba</h2>
          <p className="icon-detail">
            <Icon name="location" />
            {contact.location}
          </p>
          {contact.email && (
            <p>
              <a className="icon-detail" href={`mailto:${contact.email}`}>
                <Icon name="mail" />
                {contact.email}
              </a>
            </p>
          )}
          {contact.phone && (
            <p>
              <a
                className="icon-detail"
                href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
              >
                <Icon name="phone" />
                {contact.phone}
              </a>
            </p>
          )}
          <p>
            <a className="icon-detail" href={contact.whatsappUrl}>
              <Icon name="phone" />
              <span>
                WhatsApp
                <br />
                {contact.whatsapp}
              </span>
            </a>
          </p>
          <p>
            Use this form for business enquiries, training discussions or
            collaboration requests.
          </p>
          <p>
            We will only confirm receipt when your message has been stored
            successfully.
          </p>
        </aside>
      </div>
      <Section
        eyebrow="Helpful to know"
        title="Before you get in touch."
        tone="blue"
      >
        <EnquiryFAQ />
      </Section>
    </>
  );
}
