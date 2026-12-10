# JASEL engineering handover

## A. Architecture

The supplied Vite frontend has been replaced by Next.js App Router, React, strict TypeScript and Tailwind CSS. Server Components render the public pages. Small client boundaries implement the native mobile dialog, interactive forms and error recovery. Zod schemas are shared between browser and server. `next/image` serves retained assets; `next/font` self-hosts Manrope after build-time retrieval.

Canonical business content lives in `src/content`. Configuration lives in `src/config`. Five POST handlers call `src/lib/services/submissions.ts`; repository, notification and abuse interfaces are server-only. Native Next APIs implement metadata, structured data, sitemap, robots and generated brand/social images. No separate Express server, AI SDK, motion library or client-side demo database remains in the active application.

Node 24.x is pinned, matching the installed 24.16.0 runtime. Next.js was updated to 16.4.6 during verification, above the 16.4.5 patch level in the [official November security release](https://nextjs.org/blog/november-2026-security-release). Its eight optional compiler entries were checked against exact-version official registry metadata after npm retained incomplete records. The Windows native compiler loads successfully. TypeScript 6.0 and ESLint 9 remain within the lint toolchain's supported peer ranges.

## B. Route inventory

| Routes                                    | Implementation                                                            |
| ----------------------------------------- | ------------------------------------------------------------------------- |
| `/`                                       | Ten-part editorial homepage                                               |
| `/about`                                  | Company scope, audiences, growth method, leadership                       |
| `/founder`                                | Owner-supplied Jasmine Achok biography and portrait, role and focus areas |
| `/services`                               | Six-service numbered index                                                |
| `/services/business-consulting`           | Advisory, planning, operations                                            |
| `/services/coaching-mentorship`           | Individual/group support                                                  |
| `/services/digital-marketing`             | Brand, content and digital strategy                                       |
| `/services/entrepreneurship-development`  | Ideas, startup preparation, business planning                             |
| `/services/corporate-training`            | Team capability and workplace development                                 |
| `/services/sales-growth`                  | Sales and customer acquisition strategy                                   |
| `/programmes`                             | Five-programme catalogue                                                  |
| `/programmes/business-growth-accelerator` | Growth priorities and planning                                            |
| `/programmes/startup-to-success`          | Startup foundations                                                       |
| `/programmes/social-media-to-sales`       | Marketing and sales learning                                              |
| `/programmes/young-entrepreneurs`         | Youth enterprise development                                              |
| `/programmes/corporate-growth-leadership` | Leadership and organizational development                                 |
| `/training`                               | Five delivery formats and training enquiry                                |
| `/insights`                               | Approved publication listing / empty state                                |
| `/insights/[slug]`                        | Published article renderer; unknown/draft slugs use notFound              |
| `/events`                                 | Confirmed event listing / empty state                                     |
| `/events/[slug]`                          | Published event details and availability gate                             |
| `/contact`                                | Validated enquiry form and verified contact configuration                 |
| `/book-consultation`                      | Request workflow; service query selection                                 |
| `/programme-application`                  | Preserved programme query selection and availability gate                 |
| `/privacy`, `/terms`, `/accessibility`    | Website notices; business/legal approval still required                   |
| `/sitemap.xml`, `/robots.txt`             | Configured-domain discovery; noindex without SITE_URL                     |
| `/icon`, `/opengraph-image`               | Generated brand and social images                                         |
| Five `/api/*` POST routes                 | Validation, safe errors and availability gates                            |

25 concrete public pages plus two publishing templates are implemented. The publishing templates deliberately have no fabricated entries. Unknown slugs must return HTTP 404. No private/admin/client portal is offered.

## C. Shared components

SiteHeader, SiteFooter, Logo, Navigation (desktop/mobile), BackToTop, PageHero, Breadcrumbs, DetailNavigation, Section, ConsultationCTA, ServiceIndex, ProgrammeCatalogue, CatalogueExplorer, GrowthTimeline, TextList, EmptyState, JsonLd and SubmissionForm with typed field configuration. Brand tokens and responsive CSS cover 320–1440px+. Form semantics include labels, required indicators, autocomplete, linked error summary, live feedback, character counts, linked consent errors, pending state and preserved values on failure.

## D. Workflow status

| Workflow              | Current behavior                                                             | External requirements                                                          |
| --------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Contact               | Validates; requires durable storage and limiter, otherwise 503               | Real storage/limiter services, privacy review                                  |
| Consultation          | Same, without claiming a confirmed booking                                   | Same plus actual arrangement process                                           |
| Programme application | Programme selector and enquiry context work; intake gate controls submission | Approved intake details and storage/limiter                                    |
| Event registration    | Unknown/closed/past events rejected; capacity-limited events blocked         | Approved event; transactional capacity adapter if needed                       |
| Newsletter            | Returns 503; no email saved/subscribed                                       | Provider, verified sender, double opt-in and suppression/unsubscribe lifecycle |

The HTTP persistence and notification adapters are integration points, not provisioned infrastructure. See `INTEGRATION.md` for exact acknowledgements, idempotency, distributed limiting, queue handling and failure semantics. A mocked success test never proves external delivery.

## E. Verification

### Visual redesign from the supplied inspiration

The shared visual system now uses Manrope display typography, a floating navigation capsule, a rounded image-led navy hero with layered captions, original SVG service icons, a featured programme grid, softer blue/gold surfaces, structured growth-step cards and rounded form panels. These styles apply across the public routes. Existing content constraints and server workflows are preserved. Hover feedback respects reduced-motion preferences.

Desktop homepage, service-card and contact-form screenshots were reviewed alongside the 320px mobile layout. A final refinement increases mobile label sizes and stacks the hero's growth captions consistently. Previous source and reference screenshots are retained privately in `.checkpoints/ui-before-redesign`.

### Essential UI interactions

The services and programmes pages now have working keyword search, focus filters, live result counts, clear/reset controls and a recoverable empty state. Search and filters combine; the homepage retains its direct catalogue presentation. Programme cards display availability from canonical content.

The application page has an enabled programme selector and an actual GET availability check. An unconfirmed intake still prevents submission. Following its enquiry link preserves the selected programme in the contact subject. Contact subject text is generated from the approved programme title.

Service and programme detail pages have section links and native FAQ disclosures. A scroll-aware back-to-top control restores focus to the header and respects reduced-motion preferences. The mobile drawer has an explicit consultation action and supports outside-click dismissal as well as Escape/close controls.

Forms now include descriptive headings, character counts, a pending spinner and an inline consent error connected to its checkbox. A generic application visit shows the programme selector and guidance before an application form is presented. These UI changes do not provision storage, limiting or notification services; section D still defines delivery availability.

Verification continued on 28 November 2026. `npm run typecheck` and `npm run lint` pass. `npm test -- --maxWorkers=1` passes all 41 tests across nine files, covering content, validation, forms, navigation, submission services, origin checks and resource routing. The Windows sandbox blocks worker spawning, so the passing test run used authorized execution outside the sandbox.

Next.js is 16.4.6 and the TypeScript ESLint toolchain is pinned to compatible 8.74.0. Every lockfile package has a version, official registry URL and integrity value.

| Executed command                                                                                       | Final result                                                                                                |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `npm run typecheck`                                                                                    | Pass                                                                                                        |
| `npm run lint`                                                                                         | Pass                                                                                                        |
| `npm test -- --maxWorkers=1`                                                                           | 41 tests pass across nine files after the latest UI changes                                                 |
| `npm run build`                                                                                        | Pass; compilation, TypeScript and all 36 generated entries complete                                         |
| `npm run test:e2e`                                                                                     | 42 Chromium tests pass on the redesign in 9.0 minutes; no failed tests                                      |
| `npm audit --json --prefer-online --fetch-retries=1 --fetch-timeout=60000`                             | Zero vulnerabilities across 568 dependencies                                                                |
| `npm ci --dry-run --ignore-scripts --offline --no-audit --no-fund --cache .npm-cache --loglevel=error` | Pass; final manifest and lockfile are consistent. This is an install dry run, not a new clean installation. |

The build initially failed inside the sandbox because Google Fonts could not be retrieved; the successful production build ran with authorized network/process access. The build warns about social-image metadata falling back to localhost while `SITE_URL` is unset; production must configure the real HTTPS origin. The earlier Next.js and lint-tool advisories were resolved before the passing checks.

Saved browser failures prompted fixes for streamed soft 404 responses, the localhost/public Host origin mismatch, and narrow-screen header overflow. Regression tests cover the server fixes. Playwright starts its own production server on port 3107 and refuses to reuse a potentially stale server. All 25 concrete pages pass direct navigation and refresh without page or console errors. Unknown pages/slugs return HTTP 404. Form validation/unavailable states, desktop navigation, mobile dialog dismissal/restored focus and keyboard skip link pass. Every page passes overflow checks at 320, 375, 430, 768, 1024, 1280 and 1440px. Internal links and loaded images pass across all 25 pages. Axe scans of the homepage, both catalogues and three conversion pages report no violations against the configured WCAG A/AA tags; this does not replace a complete manual accessibility audit.

Fresh full-page screenshots are retained in `test-results/home-{320,375,768,1440}.png`. Desktop, mobile and catalogue screenshot sections were visually reviewed for header fit, readable typography, spacing, controls and image rendering. Catalogue previews are saved as `test-results/services-explorer.png` and `test-results/programmes-explorer.png`. Real provider delivery, persistence, production-domain behavior, hosted CI and live deployment remain unverified.

## F. Deployment

Use Node 24.x. Commands: `npm ci`, `npm run build`, `npm run start`. Vercel can detect the Next.js project automatically; use its managed start/runtime. Set `SITE_URL` to the real HTTPS origin, add only confirmed contact details and configure service variables from `.env.example`. Build-time Google font retrieval requires network access. Secrets must remain server-only. Complete the real staging checks in `INTEGRATION.md` before collecting personal information. No deployment or remote push is authorized or performed.

## G. Outstanding requirements

Release blockers: actual storage and distributed limiter; final privacy/retention/processor information; confirmed production domain; actual deployment verification. Missing business inputs: approved values/promise wording, founder biography/message/portrait, verified contact channels, programme intake details and genuine published content. No unsupported material is substituted.

Deferred workflows: newsletter activation and unsubscribe/suppression integration; transactional event capacity; notification outbox/reconciliation. An operator-approved provider decision is required before implementing infrastructure-specific parts. Image rights require owner confirmation.

## H. Readiness

Implemented: all 25 concrete public pages, two publication templates, five server handlers, shared UI/content/validation systems and integration contracts.

Tested locally: static checks, all 41 unit/component/service tests and all 42 Chromium tests pass after security updates. Section E records the scope and limits.

Production build verified: the fresh optimized Next.js 16.4.6 build succeeds.

Deployment configuration supplied: environment example, deployment commands, release procedure and CI workflow are included. Real domain, provider credentials, hosting project and approved business inputs are still required.

Deployed and externally verified: no. No deployment, remote push, database provisioning or email delivery is claimed. This is not a verified production release until the external requirements and staging checks are complete.

## Phase record

| Phase               | Source delivered                                                          | Verification / limitation                                                    |
| ------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 0 Protection        | `.checkpoints/prototype.zip`, archived legacy source, `BASELINE.md`       | No Git repository available                                                  |
| 1 Audit             | Baseline architecture/content matrix                                      | Mock/localStorage functionality identified                                   |
| 2 Foundation        | Next config, strict TS, Tailwind, root layout, errors, metadata resources | Production build and type checking pass                                      |
| 3 Shared UI         | Header/footer/navigation, tokens, editorial components                    | Seven viewport widths and screenshot review pass                             |
| 4 Public content    | Home, company, founder, service and programme pages, training             | Business confirmation gaps recorded                                          |
| 5 Publishing        | Typed publication models, filters, listings/detail templates              | No approved articles/events                                                  |
| 6 Conversion        | Forms and privacy/terms/accessibility pages                               | Programme availability unconfirmed                                           |
| 7 Server            | Five handlers, schemas, adapters, abuse protection                        | Real providers absent                                                        |
| 8 SEO/accessibility | Metadata, structured data, next/image/font, keyboard semantics            | SEO unit tests, keyboard checks and scoped axe scans pass                    |
| 9 Tests/CI          | Unit/component/integration/E2E tests; pinned CI actions                   | 41 unit/component/service and 42 Chromium tests pass; hosted CI not executed |
| 10 Handover         | README, environment example, integration contracts, report                | Final local results and external blockers recorded                           |

## Company profile alignment — 28 November 2026

The supplied six-page JASEL Company Profile now informs the primary tagline, company overview, mission, vision, six business areas, CEO responsibilities, organizational functions and nine-stage project delivery process. The earlier five-step growth method remains a separate advisory framework. Existing specialist service URLs are retained. Navy #062D59 and gold #DFA00B are sampled from the document, which does not publish a formal hexadecimal palette. Darker gold is used for readable text on light surfaces. The first-year roadmap is a plan, not evidence of completed activities or confirmed events. No verified contact channels, programme dates or identified founder portrait were supplied. Generic figures in the PDF are not represented as staff.

Profile update verification: production build, TypeScript and ESLint pass. Five targeted Chrome workflows pass: all public routes at 320, 768 and 1440 pixels; internal links and images; and keyboard/axe accessibility checks, now including About and Founder. Homepage and About screenshots were visually reviewed at mobile and desktop sizes. This update does not provision submission infrastructure or deploy the site.

## Full profile content and presentation — 29 November 2026

About now covers the remaining profile content: daily, weekly and monthly operating rhythm; the Board / Advisory Board, CEO and management functions; four first-year priorities; and all six phases of the 12-month growth plan. The roadmap is explicitly a plan, with no invented dates or completion status. Jump links make the longer page easier to browse. The original six-page brochure is available at `/documents/jasel-company-profile.pdf` through About, Home and the footer. It is copied without modifying the source PDF.

Events now explains the JASEL Events business area separately from the confirmed event listings. Training introduces JASEL Academy before its formats and programmes. Home and Contact include native expandable enquiry answers covering the starting point, organization support, scope/fees/timing, current availability and collaborations. Desktop hero typography is reduced to keep the full positioning statement and primary actions within a more compact introduction. All new sections retain the sampled navy/gold palette.

This content pass adds no client metrics, testimonials, staff identities, founder biography, contact channels or programme dates beyond the supplied material. The external delivery and publication requirements above still apply.

Verification for this pass: production build, TypeScript and ESLint pass. Six targeted Chrome workflows pass: company-profile jump links, a real PDF response and FAQ interaction; all public routes at 320, 768 and 1440 pixels; internal links/images; and keyboard/axe checks across eight representative pages. The copied PDF has the same SHA-256 hash as the supplied source. Home, roadmap, organizational chart and brochure layouts were visually reviewed. Screenshots are retained under `test-results/completed-*.png`.

## Header, hero and footer redesign — 30 November 2026

The shared shell now uses an editorial visual direction in `src/app/brand-shell.css`: a cream utility bar, larger original logo, plain desktop links with an active gold underline, and a restrained consultation action. The native mobile dialog retains its focus management, Escape/backdrop dismissal and navigation behavior, with updated typography and borders.

The homepage opens with large business-focused typography, the full company positioning statement, a simple image/caption composition and three working pathways to services, training and partnerships. General illustration imagery carries descriptive alternative text without staff or client identity claims. Shared inner-page heroes now use a warm background, restrained gold rule and more readable text rather than a decorative oversized arrow.

The footer is a navy directory with an invitation to consult, company and learning links, original logo, brochure download, location and legal links. The inactive newsletter form has been removed from the directory; a short truthful availability note remains, and the newsletter endpoint is still unavailable. Its browser check now verifies that the footer does not offer an inactive signup button while preserving API validation checks. No backend configuration or deployment is part of this design change.

The first visual QA pass found insufficient contrast in the oversized footer signature. Its color was increased from #305071 to #718DA9. Production build, TypeScript and ESLint pass. The final build needed automatic prerender retries on this slow Windows host, then completed successfully. Responsive checks pass at all seven widths from 320 to 1440 pixels, including the 768-pixel workflow on rerun. Mobile navigation, newsletter availability/API validation and all internal links/images pass. Desktop navigation and the eight-page accessibility audit use bounded 180-second workflow limits, with 30-second URL assertions for the two desktop transitions, after repeated local runtime timeouts; assertions and interaction coverage are retained. Initial design screenshots are under `test-results/shell-*.png`; the footer screenshot precedes the signature contrast correction.

Final verification: the eight-page axe/keyboard audit passes after the contrast correction. The complete desktop navigation/programme application workflow also passes, including an explicit destination-URL assertion before checking the selected programme. All 12 selected workflow cases have passing results across the initial run and targeted reruns. The last desktop workflow completed in 45.4 seconds. No navigation assertions were removed. The local preview server was stopped by the test runner.

## Site-wide editorial content system — 30 November 2026

`editorial-content.css`, scoped by the `editorial-site` body class, extends the approved masthead/hero/footer direction to all public content. Warm paper backgrounds, lighter heading weights, measured spacing, fine dividers and restrained gold rules replace the earlier rounded panel/pill treatments. Existing content and route relationships are retained.

Services and business areas use numbered editorial rows. Programmes use a full-width image-led feature followed by paired entries, with unchanged intake status information and discovery controls. Founder, mission/vision, audiences, process timelines, operational rhythm, roadmap, organizational structure, training, download sections and FAQs share the same geometry and typography. Detail pages use readable section divisions, simple jump links and a consistent sidebar. Contact, consultation and application pages use straight-edged fields, clearer form grouping and the existing validation, disabled and unavailable states. Empty listings and legal pages are included. The shared consultation strip uses a lighter treatment to lead into the navy footer.

The shared Section component now has a semantic heading header and a content wrapper, and business-area entries group their text separately from their numbers. The masthead and footer retain their established styling. No content claims, submission delivery integrations or deployment settings changed.

Verification: production build and TypeScript pass, and ESLint passes on the changed TypeScript files. The full Chrome suite passed 41 of 43 cases initially, covering all 25 public routes, real 404s, navigation, brochure download, filtering, disclosure/back-to-top controls, seven screen widths, links/images and the eight-page keyboard/axe audit. Two conversion checks exceeded their old five-second assertions; explicit destination-URL and actual POST-response waits were added without changing the application or removing assertions. Both targeted reruns pass, so all 43 cases have passing results. Browser tracing was disabled for this run to reduce overhead; responsive workflow limits are bounded at 180 seconds. Visual review covers services, programmes, purpose, leadership, contact and training at desktop and phone widths. Illustrative images were explicitly decoded before the final captures. Previews are retained as `test-results/editorial-*.png`. The dedicated visual preview and test-owned servers were stopped.

## Purposeful UI elements — 30 November 2026

Added a small shared SVG icon system beside visible labels: business areas, training formats, brochure downloads and programme facts. Icons are decorative for assistive technology and introduce no new logo or identity claims. Programme sidebars now group application availability with a semantic definition list for schedule, duration and fees; unconfirmed values remain explicit.

Native FAQ summaries now show plus/minus indicators tied to their actual open state, retaining keyboard operation. SectionNavigation replaces plain long-page jump links with a sticky reading bar and one `aria-current="location"` indicator that follows actual scroll position. It measures the header and reading bar so anchor targets remain visible, reacts to viewport/element resizing and cleans up scroll/resize listeners and reading-offset state on unmount. On narrow screens the bar scrolls horizontally. No submission, authentication or external service functionality changed.

Verification: production build, TypeScript and changed-file ESLint pass. Seven targeted Chrome workflows pass: profile navigation/download, detail links/FAQ/back-to-top, section tracking and native keyboard disclosure controls, all public routes at 320/768/1440 pixels and a ten-page keyboard/axe audit (now including a programme detail page and Training). Desktop and phone captures of the icon rows, programme information panel and FAQ open/closed states were visually reviewed. A final section-selection refinement uses the actual nearest heading position rather than the order of jump-link items, covering About's different link/reading order. Visual previews are retained under `test-results/ui-*.png`.

The final reading-order regression passes on the rebuilt site, covering both service-page scrolling and About-page navigation, mobile layout and native FAQ keyboard toggles. Test-owned preview servers were stopped on completion.

## Consistent action icons — 1 December 2026

Extended the existing shared SVG icon component for navigation, direction, downloads, location, search, reset and submission actions. Replaced font-dependent arrow and control characters throughout the public pages, header and footer with consistent line icons. The mobile drawer uses matching menu/close icons; catalogue search, clear, reset and empty states share the same visual system. Location markers accompany the footer, drawer and contact details. Configured email and telephone links also have contextual icons. Icons retain the established navy/gold colors and scale to their surrounding link or button.

Text labels remain visible; SVGs are hidden from assistive technology and cannot receive focus. Icon-only controls retain their existing accessible labels. Navigation and form unit checks now identify controls by their plain text names. The original logo and decorative footer signature are preserved. No dependency was added.

Verification: production build, TypeScript and changed-file ESLint pass. Four form unit tests pass, and both navigation unit tests pass using a thread worker after local fork-worker startup timeouts. Seven Chrome workflows pass: mobile dialog keyboard/focus behavior, catalogue search/filter/reset/empty-state controls, contact/consultation validation and unavailable states, all public routes at 320/768/1440 pixels, and the ten-page keyboard/axe accessibility audit. Desktop header/hero and mobile footer captures were visually reviewed; screenshots are retained under `test-results/shell-*.png`. No backend configuration or deployment changed.

## Supplied founder portrait and biography — 8 December 2026

The owner supplied `public/assets/aistudio/founder.png` and confirmed Jasmine Achok's positioning as Business Growth Coach & Mentor and Founder & CEO of JASEL Company. Her approved biography describes helping entrepreneurs build profitable businesses, attract customers and increase sales through mentorship, business strategy and digital marketing. The profile includes Money, Business, Sales and Leadership as focus areas and Juba, South Sudan as her location. These supplied details resolve the earlier portrait/biography gaps recorded above; no qualifications, testimonials or results were added.

Home, About and Founder use shared founder content and a shared responsive portrait component. The real portrait replaces the initials panels, retains its full square framing, has descriptive alternative text and explicit dimensions, and loads with priority on the founder page. The founder page includes the supplied biography, focus areas and a working link to request a business-goals consultation. Page metadata and Person/Organization structured data reflect the same approved information.

Verification: production build and TypeScript pass. Five existing Chrome workflows pass: all public routes at 320/768/1440 pixels, internal links/images and the ten-page keyboard/axe audit. The portrait loads on all three updated pages at desktop and phone widths. The founder biography, photograph and lower call to action were visually reviewed; captures are retained under `test-results/founder-*.png`. Test-owned servers stopped on completion. No deployment or backend settings changed.

## Image-free homepage hero — 8 December 2026

Replaced the homepage hero photograph and image caption with a navy typographic composition: “Ideas. Direction. Possibility.” Gold and muted blue arch linework is drawn entirely in CSS, with decorative geometry hidden from assistive technology. The lower panel retains the company message and provides a visible About JASEL link with a keyboard focus indicator. The panel adapts to desktop, tablet and phone widths. Existing consultation/service actions, hero pathways and the founder portrait below are retained. Removed the unused hero-photo CSS and caption-icon overrides.

Verification: production build and TypeScript pass. Four existing Chrome workflows pass: all public routes at 320/768/1440 pixels and the ten-page keyboard/axe accessibility audit. Visual captures at 320/375/768/1440 pixels confirm the typographic panel is readable, with no hero image elements and one founder portrait retained below. Captures are retained under `test-results/designed-hero-*.png`. No dependencies were added and no deployment settings changed.
