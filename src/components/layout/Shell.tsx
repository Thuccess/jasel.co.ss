import { Icon } from '@/components/ui/Icon';
import Image from 'next/image';
import Link from 'next/link';
import { company } from '@/content/company';
import { contact } from '@/config/contact';
import { programmes } from '@/content/programmes';
import { Navigation } from './Navigation';
export function Logo() {
  return (
    <Link className="brand" href="/" aria-label="JASEL COMPANY home">
      <Image
        src={company.logo}
        alt="JASEL COMPANY"
        width={123}
        height={95}
        priority
      />
    </Link>
  );
}
export function SiteHeader() {
  return (
    <header className="masthead" id="site-top" tabIndex={-1}>
      <div className="masthead-utility">
        <div className="container">
          <span>Rooted in South Sudan. Built for possibility.</span>
          <a
            href="/documents/jasel-company-profile.pdf"
            download="JASEL-Company-Profile.pdf"
          >
            Company profile{' '}
            <span aria-hidden="true">
              <Icon name="download" />
            </span>
          </a>
        </div>
      </div>
      <div className="container header-inner">
        <Logo />
        <Navigation />
        <Link className="button header-cta" href="/book-consultation">
          Let’s talk{' '}
          <span aria-hidden="true">
            <Icon name="arrowUpRight" />
          </span>
        </Link>
      </div>
    </header>
  );
}
export function SiteFooter() {
  return (
    <footer className="brand-footer">
      <div className="container">
        <div className="footer-invitation">
          <div>
            <p className="eyebrow">Your next chapter starts here</p>
            <h2>
              Good ideas deserve
              <br />a way <em>forward.</em>
            </h2>
          </div>
          <Link className="footer-invitation-link" href="/book-consultation">
            <span>Let’s build what’s next</span>
            <span className="footer-invitation-arrow" aria-hidden="true">
              <Icon name="arrowUpRight" />
            </span>
          </Link>
        </div>
        <div className="footer-directory">
          <div className="footer-identity">
            <Logo />
            <p>
              Building businesses.
              <br />
              Developing leaders.
              <br />
              Creating opportunities.
            </p>
            <span className="footer-location">
              <Icon name="location" />
              <span>
                Malakia, Juba
                <br />
                South Sudan
              </span>
            </span>
            <p className="footer-whatsapp">
              <a className="icon-detail" href={contact.whatsappUrl}>
                <Icon name="phone" />
                <span>
                  WhatsApp
                  <br />
                  {contact.whatsapp}
                </span>
              </a>
            </p>
          </div>
          <nav aria-label="Footer company links">
            <h3>Discover JASEL</h3>
            <Link href="/about">Our company</Link>
            <Link href="/founder">Our leadership</Link>
            <Link href="/services">Our expertise</Link>
            <Link href="/insights">Insights</Link>
            <Link href="/events">Events & connections</Link>
            <Link href="/contact">Get in touch</Link>
          </nav>
          <nav aria-label="Footer programmes">
            <h3>Learn & grow</h3>
            <Link href="/training">Training & workshops</Link>
            {programmes.map((item) => (
              <Link key={item.slug} href={`/programmes/${item.slug}`}>
                {item.title.replace('JASEL ', '')}
              </Link>
            ))}
            <Link href="/programmes">
              All programmes{' '}
              <span aria-hidden="true">
                <Icon name="arrowUpRight" />
              </span>
            </Link>
          </nav>
          <div className="footer-resource">
            <h3>A closer look</h3>
            <p>Our purpose, people and approach. In one place.</p>
            <a
              className="footer-profile-link"
              href="/documents/jasel-company-profile.pdf"
              download="JASEL-Company-Profile.pdf"
            >
              <span>
                Company profile<small>PDF · 6 pages · 14.3 MB</small>
              </span>
              <span aria-hidden="true">
                <Icon name="download" />
              </span>
            </a>
            <p className="footer-newsletter-note">
              Newsletter subscriptions are not available yet.{' '}
              <Link href="/contact">Connect with us directly.</Link>
            </p>
          </div>
        </div>
        <div className="footer-signature" aria-hidden="true">
          <span>JASEL</span>
          <span className="signature-caption">
            Business ambition.
            <br />
            Human possibility.
          </span>
          <svg viewBox="0 0 100 100" fill="none">
            <path
              d="M15 85 85 15M15 15h70v70"
              stroke="currentColor"
              strokeWidth="6"
            />
          </svg>
        </div>
        <div className="footer-colophon">
          <small>
            © {new Date().getUTCFullYear()} {company.name}
          </small>
          <span>Strategy · Entrepreneurship · Leadership</span>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/accessibility">Accessibility</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
