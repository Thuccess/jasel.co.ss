# Protected prototype baseline

Inspection on 30 October 2026 found no `.git` directory: `git status --short` returned “not a git repository.” No commits, resets, remote writes or publication were performed. A complete source checkpoint was created in `.checkpoints/prototype.zip` before implementation. Original source has also been moved to `.checkpoints/legacy-source`; original image assets remain in `src/assets/images` and `public/assets/aistudio`.

The starting application used Vite, React, a `NavContext` and a route switch in `App.tsx`. There was no lockfile, installed dependencies, production persistence or server API. Node is 24.16.0. Original commands: `dev: vite --port=3000 --host=0.0.0.0`, `build: vite build`, `preview: vite preview`, `lint: tsc --noEmit`; the destructive prototype clean script has been removed.

## Migration matrix

| Prototype                     | Replacement                                                        |
| ----------------------------- | ------------------------------------------------------------------ |
| App.tsx switch / NavContext   | Next.js App Router with real URLs                                  |
| Home/About/Founder views      | Dedicated server pages and editorial compositions                  |
| Services/Programmes views     | Typed content and static detail routes                             |
| Training view                 | Five confirmed delivery formats                                    |
| localStorage dataService      | Server-only repository / notifier / limiter interfaces             |
| Simulated enquiries           | Zod, route handlers and truthful unavailable errors                |
| Demo Insights/Events          | Publication-filtered content models and empty states               |
| Client portal/admin/dashboard | Retired demo features; no authentication or private portal claimed |
| Mock success stories/metrics  | Excluded from public output                                        |
| Prototype assessment scoring  | Retired unsupported scoring model                                  |
| Vite/index.html               | Next layout, metadata, sitemap, robots, errors                     |

## Content review required

Historical note: the review below describes the original migration baseline. On 28 November 2026 the owner supplied the six-page JASEL Company Profile. Its mission, vision, business areas, leadership responsibilities, organizational functions and project process have since been incorporated. See the company profile alignment entry in HANDOVER.md. The profile roadmap is not evidence of completed activities or confirmed event dates.

The prototype configuration labels itself authoritative but no independent profile is present. It conflicts with the brief in several places (for example “Monitor” instead of “Measure”). Its contact addresses and telephone numbers explicitly identify themselves as placeholders. The new site uses the attached brief as the confirmed business source.

Preserved privately for review: proposed legal suffix, expanded address, founder history and quotation, mission/vision/promise wording, team departments, office hours, programme duration/fees/schedules, client identities, metrics, success stories, articles and events. None of these unsupported claims is published. At the initial review no approved founder portrait was available, so initials were used. On 8 December 2026 the owner supplied Jasmine Achok's portrait and coaching biography; these now appear on Home, About and Founder, replacing the initials panels.

The existing JASEL logo is retained. Existing business/training images are used as general illustrations, with descriptive alt text and no identity claims. The owner must confirm image usage rights before publication.
