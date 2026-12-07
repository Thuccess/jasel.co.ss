import Link from 'next/link';
import { PageHero, Breadcrumbs } from '@/components/ui/Editorial';
import { pageMetadata } from '@/config/site';
export const metadata = pageMetadata(
  'Accessibility',
  'Accessibility features and ways to report a difficulty using the JASEL website.',
  '/accessibility',
);
export default function AccessibilityPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Accessibility' }]} />
      <PageHero
        eyebrow="Access for everyone"
        title="Accessibility statement"
        description="The website is designed to support keyboard navigation, readable content and accessible forms."
      />
      <div className="container section legal-copy">
        <h2>Features available</h2>
        <p>
          A skip link moves directly to the main content. Navigation uses
          standard links and the mobile menu supports Escape to close. Form
          controls have labels and errors are announced with links to affected
          fields.
        </p>
        <h2>Display and interaction</h2>
        <p>
          Layouts adapt to narrow screens. Browser zoom and text resizing are
          supported. Focus indicators help keyboard users see their position.
          Reduced-motion preferences are respected.
        </p>
        <h2>Our target</h2>
        <p>
          WCAG 2.2 Level AA is the design target. This statement does not claim
          independent certification or that every possible assistive technology
          workflow has been verified.
        </p>
        <h2>Report a difficulty</h2>
        <p>
          Use the <Link href="/contact">contact page</Link> to describe the page
          and action that caused difficulty. Include your browser or assistive
          technology if you are comfortable doing so.
        </p>
      </div>
    </>
  );
}
