# Company Website

Independent Next.js + TypeScript website modernization prototype for Shutter 2000 Plus. The current production website remains untouched; adoption depends on company review and approval.

## Status

The development preview includes a home page, a preview guide, and an accessible shared shell. Product, service, project, and enquiry features are later backlog items. Approved wording, imagery, and publication remain company decisions under WEB-001 and the adoption gates.

## Structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Next.js App Router pages, global tokens and preview metadata |
| `src/components/layout/` | Shared header, navigation, main and footer |
| `src/content/` | Reserved for reviewed structured content |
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

The browser suite uses Playwright **1.65.1** and starts the production build on a dedicated loopback port. Keep port 55183 free when running it. Linux runners that need browser system packages use `pnpm exec playwright install --with-deps --only-shell chromium`. If a Playwright executable is missing, install the browser again with the pinned dependencies active.

To inspect the build manually, run `pnpm start` after `pnpm build`. Routes are `/` and `/preview`. All pages request `noindex, nofollow`, and `/robots.txt` disallows crawling. Index controls provide no access restriction.

See the [implementation decisions](docs/adr/001-preview-foundation.md), [design baseline](docs/architecture/website-design.md), and [development backlog](docs/planning/development-backlog.md).

## Contributors and handover
Track individual work through issues and reviewed PRs. Record actual contributions and maintain approved setup, demo and handover instructions. Publication and licensing require company approval.
