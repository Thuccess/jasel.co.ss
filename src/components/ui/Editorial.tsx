import { Icon } from '@/components/ui/Icon';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { method } from '@/content/company';
import { SectionNavigation } from './SectionNavigation';
export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero editorial-page-hero">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
        {children}
      </div>
    </section>
  );
}
export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav className="container breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link href="/">Home</Link>
        </li>
        {items.map((item, index) => (
          <li key={index}>
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
export function DetailNavigation({
  items,
}: {
  items: { id: string; label: string }[];
}) {
  return <SectionNavigation items={items} />;
}
export function Section({
  eyebrow,
  title,
  children,
  tone = '',
}: {
  eyebrow?: string;
  title: string;
  children: ReactNode;
  tone?: string;
}) {
  return (
    <section className={`section ${tone}`}>
      <div className="container">
        <header className="section-heading">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2>{title}</h2>
        </header>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}
export function ConsultationCTA() {
  return (
    <section className="consultation-cta">
      <div className="container split">
        <div>
          <p className="eyebrow">Your next chapter</p>
          <h2>
            Let’s put your business
            <br />
            ambitions into motion.
          </h2>
        </div>
        <div>
          <p>
            Tell us where you are and where you want to go. A consultation
            request starts the conversation; arrangements are confirmed
            separately.
          </p>
          <Link className="button gold" href="/book-consultation">
            Request a consultation{' '}
            <span aria-hidden="true">
              <Icon name="arrowUpRight" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
export function GrowthTimeline() {
  return (
    <ol className="growth-timeline">
      {method.map((step, index) => (
        <li key={step.title}>
          <span className="step-number">0{index + 1}</span>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
export function TextList({ items }: { items: string[] }) {
  return (
    <ul className="text-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
export function EmptyState({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="empty-state">
      <span className="rule" />
      <h2>{title}</h2>
      <p>{children}</p>
      <Link className="text-link" href="/contact">
        Talk to JASEL{' '}
        <span aria-hidden="true">
          <Icon name="arrowUpRight" />
        </span>
      </Link>
    </div>
  );
}
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
