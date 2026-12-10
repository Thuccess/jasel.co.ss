import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import { SiteHeader, SiteFooter } from '@/components/layout/Shell';
import { BackToTop } from '@/components/layout/BackToTop';
import { JsonLd } from '@/components/ui/Editorial';
import { company, founder } from '@/content/company';
import { siteUrl } from '@/config/site';
import './globals.css';
import './brand-shell.css';
import './editorial-content.css';
const bodyFont = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default:
      'JASEL COMPANY | Building Businesses. Developing Leaders. Creating Opportunities.',
    template: '%s | JASEL COMPANY',
  },
  description: company.description,
  icons: {
    icon: { url: company.logo, type: 'image/png' },
    apple: company.logo,
  },
  robots: siteUrl
    ? { index: true, follow: true }
    : { index: false, follow: false },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={bodyFont.variable}>
      <body className="editorial-site">
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <BackToTop />
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: company.name,
            description: company.description,
            ...(siteUrl
              ? { url: siteUrl.href, logo: new URL(company.logo, siteUrl).href }
              : {}),
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Malakia, Juba',
              addressCountry: 'SS',
            },
            founder: {
              '@type': 'Person',
              name: company.founder,
              jobTitle: [founder.role, founder.title],
              description: founder.bio,
              ...(siteUrl
                ? { image: new URL(founder.portrait, siteUrl).href }
                : {}),
            },
          }}
        />
      </body>
    </html>
  );
}
