import Link from 'next/link';
import { Icon, type IconName } from './Icon';
import {
  businessAreas,
  company,
  projectProcess,
  firstYearPriorities,
  growthPlan,
  operationalRhythm,
  organizationFunctions,
  enquiryQuestions,
} from '@/content/company';

export function BusinessAreas() {
  const icons: IconName[] = [
    'book',
    'chart',
    'calendar',
    'megaphone',
    'clipboard',
    'people',
  ];
  return (
    <div className="business-areas">
      {businessAreas.map((area, index) => (
        <article className="business-area" key={area.title}>
          <span className="area-number" aria-hidden="true">
            <Icon name={icons[index]} />0{index + 1}
          </span>
          <div className="business-area-copy">
            <h3>{area.title}</h3>
            <p>{area.description}</p>
            <Link className="text-link" href={area.href}>
              {area.action}{' '}
              <span aria-hidden="true">
                <Icon name="arrowUpRight" />
              </span>
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function MissionVision() {
  return (
    <div className="purpose-grid">
      <article>
        <p className="eyebrow">Our mission</p>
        <h3>Equip people. Build possibilities.</h3>
        <p>{company.mission}</p>
      </article>
      <article>
        <p className="eyebrow">Our vision</p>
        <h3>A stronger future for enterprise.</h3>
        <p>{company.vision}</p>
      </article>
    </div>
  );
}

export function ProjectProcess() {
  return (
    <>
      <p className="lead project-intro">
        Every project is managed with clear responsibilities, timelines,
        budgets, monitoring and client feedback.
      </p>
      <ol className="project-process">
        {projectProcess.map((step, index) => (
          <li key={step}>
            <span aria-hidden="true">0{index + 1}</span>
            <h3>{step}</h3>
          </li>
        ))}
      </ol>
    </>
  );
}

export function CompanyDirection() {
  return (
    <>
      <div className="priority-banner">
        <div>
          <p className="eyebrow">First-year priorities</p>
          <h3>Focus where opportunity begins.</h3>
        </div>
        <ul>
          {firstYearPriorities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <p className="roadmap-note">
        This is the company profile’s first-year development plan. The phases
        describe intended priorities; they are not a calendar of confirmed
        launches or completed milestones.
      </p>
      <ol className="company-roadmap">
        {growthPlan.map((phase, index) => (
          <li key={phase.period}>
            <div className="roadmap-phase">
              <span aria-hidden="true">0{index + 1}</span>
              <p>{phase.period}</p>
            </div>
            <h3>{phase.title}</h3>
            <p>{phase.description}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

export function OperatingRhythm() {
  return (
    <div className="operating-rhythm">
      {operationalRhythm.map((item, index) => (
        <article key={item.title}>
          <span className="area-number" aria-hidden="true">
            0{index + 1}
          </span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </div>
  );
}

export function OrganizationStructure() {
  return (
    <div
      className="organization-chart"
      aria-label="JASEL organizational structure"
    >
      <div className="organization-board">Board / Advisory Board</div>
      <div className="organization-ceo">
        <span>Chief Executive Officer</span>
        <Link href="/founder">
          Jasmine Achok{' '}
          <span aria-hidden="true">
            <Icon name="arrowUpRight" />
          </span>
        </Link>
      </div>
      <ul>
        {organizationFunctions.map((item) => (
          <li key={item}>
            {item}
            <span>Management function</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProfileDownload() {
  return (
    <div className="profile-download">
      <div className="profile-document" aria-hidden="true">
        <span>JASEL</span>
        <strong>
          Company
          <br />
          profile.
        </strong>
        <span>STRATEGY • ENTREPRENEURSHIP • LEADERSHIP</span>
      </div>
      <div>
        <p className="eyebrow">The company at a glance</p>
        <h3>Take JASEL with you.</h3>
        <p>
          Explore our purpose, business areas, leadership structure and approach
          to delivery in the original company profile.
        </p>
        <a
          className="button"
          href="/documents/jasel-company-profile.pdf"
          download="JASEL-Company-Profile.pdf"
        >
          Download company profile <Icon name="download" />
        </a>
        <p className="download-meta">PDF · 6 pages · 14.3 MB</p>
      </div>
    </div>
  );
}

export function EnquiryFAQ() {
  return (
    <div className="enquiry-faq">
      {enquiryQuestions.map((item) => (
        <details className="faq" key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
