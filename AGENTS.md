# AGENTS.md — Company Website

## Project context
Independent Next.js + TypeScript website modernization prototype for Shutter 2000 Plus. The current production website remains untouched; adoption depends on company review and approval.

## Working agreement
- Read README.md, the relevant requirements/decisions and existing code before editing. Treat proposed features and unverified assumptions as such.
- Keep changes focused on the assigned issue. Do not silently change scope, architecture, interfaces, or dependencies; record consequential decisions as ADRs and seek team review.
- Before editing, use the [Website branch lifecycle](CONTRIBUTING.md#website-branch-lifecycle) to decide whether to reuse the active branch for a section or create a focused topic branch from `origin/dev`. Keep related development on that branch and retire it after its PR merges into `dev`. Use small commits and reviewed pull requests. Do not push directly to protected branches, deploy, publish, or change repository settings without authorization.
- Match established conventions. Prefer simple, maintainable implementations over speculative abstractions; do not introduce microservices or infrastructure without a demonstrated need.
- Add or update relevant tests and documentation. Run the checks available in the repository; report commands, actual outcomes and anything not run. Never claim unverified success.
- Never commit credentials, production environment files, real customer/supplier data, unapproved company assets, raw interview transcripts or confidential business records. Use synthetic fixtures and .env.example with placeholders.
- Keep the public portfolio and company handover distinct; publication, licensing and production access require approval. Do not infer that a project is open source.
- Do not implement cross-repository integrations without a documented agreement; each deliverable must remain independently adoptable.

## Architecture and boundaries
- Use Next.js App Router, TypeScript strict mode and Tailwind CSS as the proposed stack. Keep pages and route handlers under src/app; reusable components under src/components; structured copy and product data under src/content. Prefer Server Components; use Client Components only for interactive behavior.
- Start with structured content rather than a CMS unless company editing requirements justify it. Keep the website independent of the IMS and CRM. Do not expose internal stock, staff or customer records.
- Build a responsive product/service catalogue, projects, company information, repair/contact paths and a clear quotation journey. Confirm which products and claims are current with company stakeholders. Do not invent prices, warranties, certifications, customer testimonials or project statistics.

## UX, security and content
- Before UI work, read the [website design system](docs/design/design-system.md). Use semantic tokens and shared components from `src/components/ui/`. Define color literals in the theme layer, use semantic color utilities, and document justified exceptions. Update the design-system document and any affected guidance when decisions change.
- Prioritize clear hierarchy, keyboard navigation, semantic HTML, accessible forms, readable contrast, responsive layouts and optimized images. Respect reduced-motion preferences. Add useful metadata, canonical URLs, sitemap and robots controls for the intended environment.
- Use named imports from `lucide-react` for UI icons. Match icon choices to the Final Wireframe. Set decorative icon SVGs to `aria-hidden="true"` and `focusable="false"`, preserve visible labels, and put an accessible name on each icon-only button or link.
- Document baseline audit findings and test improvements using task-based usability checks. Distinguish measured accessibility/performance findings from opinions and expected conversion benefits.
- Validate quote inputs on the server; apply spam/rate-limit safeguards and minimize collected information. In previews, use a simulated submission or a designated test destination; do not collect or send live enquiries without approval. Never publish preview environments as the official company site or replace existing DNS/hosting.
- Use approved logos/photos/copy or clearly marked neutral placeholders. Do not scrape third-party copyrighted assets or fabricate reviews. Respect the company's ownership and deployment decision.

## Tests and development commands
Use Node.js 24.23.0 and pnpm 11.9.0 with the committed lockfile. Run `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build`. Install Playwright Chromium with `pnpm exec playwright install --only-shell chromium` and run `pnpm test:e2e` against the built app. See README.md for startup and browser setup. Extend the tests as product discovery and quote validation are implemented. Record actual Lighthouse and browser results when collected.

## Definition of done
Acceptance criteria addressed, appropriate checks performed or explicitly marked not run, relevant documentation updated, and limitations disclosed. A human reviewer decides whether the change is ready to merge.

## Current design baseline and foundation gate

- Read `docs/architecture/website-design.md` and `docs/planning/development-backlog.md` before each task. Use stable WEB-NNN IDs, real GitHub issue links, acceptance criteria and actual dependencies.
- Next.js App Router/strict TypeScript/Tailwind/pnpm; Server Components by default, explicit synthetic preview state. Never store or send quote data; no production hosting/DNS/indexing.
- Verify frozen install, lint, typecheck, tests, build and desktop/mobile browser smoke; document exact versions and any unexecuted check.
- Scope and technical foundations are separate: do not falsely close scope/approval issues or claim the full solution is delivered.
