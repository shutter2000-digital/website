# Company Website

Independent Next.js + TypeScript website modernization prototype for Shutter 2000 Plus. The current production website remains untouched; adoption depends on company review and approval.

## Status

The development preview includes the Final Wireframe homepage, About Us, Projects, Testimonials, Contact Us, three service detail pages, and six product detail pages. The homepage's **What we do** and **What we offer** sections serve as directories. The footer and Contact Us use the archived office details. The Contact Us form is a local-only demo that does not send or save messages. Dedicated repair call controls stay disabled in the preview. The showroom displays a Google map and directions link. Confirm current claims, remaining media, and live publication through the adoption review.

## Structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Next.js App Router pages, global styles and preview metadata |
| `src/styles/theme.css` | Theme entry point and semantic tokens |
| `src/components/ui/` | Shared buttons and form fields |
| `src/components/layout/` | Shared header, navigation, main and footer |
| `src/components/home/` | Homepage layout styles |
| `src/components/wireframe/` | Shared masthead, media, galleries, company statistics, and quote prompt |
| `src/components/projects/` | Project filters, pagination, and cover previews |
| `src/content/` | Typed company copy, contact placeholders, navigation, and gallery records |
| `tests/unit/` and `tests/e2e/` | Component tests and desktop/narrow Chromium smoke tests |
| `.github/workflows/ci.yaml` | Pull request and main-branch verification |
| `docs/` | Design baseline, backlog and implementation decisions |

## Run locally

Install Node.js **24.23.0** and pnpm **11.9.0**. With the pinned Node version active, install pnpm with `npm install --global pnpm@11.9.0` if needed. The project pins Next.js **16.4.6**, React **19.3.1**, TypeScript **6.0.3**, and Tailwind CSS **4.3.5**. The package manifest and lockfile record exact dependencies.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open <http://127.0.0.1:3000>. The foundation needs no local credentials or environment file. On Windows PowerShell, use `npm.cmd` and `pnpm.cmd` if the script shims are blocked by the execution policy.

## Replace preview assets and styling

Place approved images under `public/` and add an `image` with a root-relative `src` and suitable `alt` to the corresponding record in `src/content/`. The homepage, projects, services, and product files hold media references and display copy. The first photo in a project record supplies its cover on Projects and Featured Projects. For a decorative image, use an empty alternative when nearby text conveys the same information. Edit semantic styling through [the design system](docs/design/design-system.md). Open `/design-system` under `pnpm dev` to review tokens and controls.

Import UI icons by name from `lucide-react`. Give each icon-only control an accessible name and hide decorative SVGs from assistive technology.

The six product detail pages use WebP copies of the archived product galleries. The Roller Doors and Roller Shutters pages share the documented see-through polycarbonate examples. The original catalogue's hardware images are grouped by part type.

The local Projects preview uses WebP copies from the company gallery. One Galle Face, Residential installations, Cinnamon Life, and Commercial installations each use the four distinct photos from their original galleries; Softlogic uses both of its photos. New Manning Market uses its own image from the archived homepage because the live Projects page duplicates the One Galle Face gallery there. Pitakotte is omitted because the available files are promotional posters, not standalone repair photos. Projects without photos are not shown, and empty categories are hidden. Publication remains subject to company clearance.

The homepage carousel and `/testimonials` share the six original customer quotes and bylines. The preview uses the approved Norfolk hero photograph, the company mark in the header and footer, and the 21 partner marks from the earlier prototype. The closing quote banner uses a decorative synthetic image.

## Verify a checkout

```sh
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install --only-shell chromium
pnpm test:e2e
```

Lint checks authored UI colors against the theme conventions. The browser suite uses Playwright **1.65.1** and starts the production build on a dedicated loopback port. Keep port 55183 free when running it. Linux runners that need browser system packages use `pnpm exec playwright install --with-deps --only-shell chromium`. If a Playwright executable is missing, install the browser again with the pinned dependencies active.

To inspect the build manually, run `pnpm start` after `pnpm build`. Start at `/` to navigate the preview, or open `/preview` for its review status. You can open a project directly at `/projects#one-galle-face` or open the Commercial filter at `/projects#commercial`.

## Search metadata and indexing

Each public content route has its own search title and description. Development and default production builds use preview mode. Pages request `noindex, nofollow`, robots.txt disallows crawling, and the sitemap returns 404. Use hosting access controls for private previews.

After the company approves public indexing and the content and assets for publication, set `WEBSITE_INDEXABLE=true` and set `WEBSITE_CANONICAL_ORIGIN` to the approved HTTPS origin at build time. Use a bare origin such as `https://www.example.com` and rebuild when either value changes. A missing or invalid origin keeps the build in preview mode. The public configuration adds self-referencing canonicals, Open Graph and Twitter cards, the XML sitemap, and organization and breadcrumb structured data. The review guide and development showcase stay out of the sitemap.

To test a public-configured build locally, set both values with `https://www.example.com` as the origin, run `pnpm build`, and run `pnpm test:e2e tests/e2e/seo.spec.ts` with the same values. Clear both variables and rebuild before running the full preview suite.

See the [implementation decisions](docs/adr/001-preview-foundation.md), [design baseline](docs/architecture/website-design.md), and [development backlog](docs/planning/development-backlog.md).

## Contributors and handover
Track individual work through issues and reviewed PRs. Record actual contributions and maintain approved setup, demo and handover instructions. Publication and licensing require company approval.
