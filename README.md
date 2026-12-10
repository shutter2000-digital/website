# Company Website

Next.js and TypeScript website for Shutter 2000 Plus.

## Status

The site includes a homepage, About Us, Projects, Testimonials, Contact Us, three service pages, and six product pages. The homepage's **What we do** and **What we offer** sections serve as directories. Customers can request a quote by email or phone, call the repair hotline, and open showroom directions from Contact Us.

## Structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Next.js App Router pages, global styles, metadata, robots.txt, and sitemap |
| `src/styles/theme.css` | Theme entry point and semantic tokens |
| `src/components/ui/` | Shared buttons and form fields |
| `src/components/layout/` | Shared header, navigation, main and footer |
| `src/components/home/` | Homepage layout styles |
| `src/components/wireframe/` | Shared masthead, media, galleries, company statistics, and quote prompt |
| `src/components/projects/` | Project filters, pagination, and cover previews |
| `src/content/` | Typed company copy, contact details, navigation, and gallery records |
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

## Update assets and styling

Place approved images under `public/` and add an `image` with a root-relative `src` and suitable `alt` to the corresponding record in `src/content/`. The homepage, projects, services, and product files hold media references and display copy. The first photo in a project record supplies its cover on Projects and Featured Projects. For a decorative image, use an empty alternative when nearby text conveys the same information. Edit semantic styling through [the design system](docs/design/design-system.md). Open `/design-system` under `pnpm dev` to review tokens and controls.

Import UI icons by name from `lucide-react`. Give each icon-only control an accessible name and hide decorative SVGs from assistive technology.

The six product detail pages use WebP copies of the archived product galleries. The Roller Doors and Roller Shutters pages share the documented see-through polycarbonate examples. The original catalogue's hardware images are grouped by part type.

Projects uses WebP copies from the company gallery. New Manning Market uses its own image from the original homepage. Projects with available installation photos appear in the portfolio.

The homepage carousel and `/testimonials` share the six original customer quotes and bylines. The homepage uses the Norfolk hero photograph and 21 partner marks. The closing quote banner uses a decorative synthetic image.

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

To inspect the build manually, run `pnpm start` after `pnpm build`. You can open a project directly at `/projects#one-galle-face` or open the Commercial filter at `/projects#commercial`.

## Production cutover

Set `WEBSITE_INDEXABLE=true` when building for the public host. The canonical origin defaults to `https://www.shutter2000.com`. Set `WEBSITE_CANONICAL_ORIGIN` to a different approved HTTPS origin if needed. Rebuild when either value changes.

The public build serves `/robots.txt` and an XML sitemap of the 14 content routes at `/sitemap.xml`. It also adds self-referencing canonicals, social sharing tags, and organization and breadcrumb structured data. `next.config.ts` permanently redirects the original navigation URLs to their current destinations. The original routes and business contact details are listed on the [company website](https://www.shutter2000.com/).

Development and builds without the public flag use `noindex, nofollow`, disallow crawling, and return 404 for the sitemap. An invalid origin override also disables indexing. Use hosting access controls for private staging deployments.

Verify the release on loopback with `WEBSITE_INDEXABLE=true`, `pnpm build`, and `pnpm test:e2e tests/e2e/seo.spec.ts`. Confirm the sitemap, redirects, and enquiry links on the public host at cutover. Clear the indexing variables and rebuild to run the default test suite.

See the [implementation decisions](docs/adr/001-preview-foundation.md), [design baseline](docs/architecture/website-design.md), and [development backlog](docs/planning/development-backlog.md).

## Contributors and handover
Track individual work through issues and reviewed PRs. Maintain the setup and handover instructions.
