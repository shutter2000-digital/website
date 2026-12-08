# Website — Requirements, architecture and evaluation baseline

Version 0.1.0 | Proposed implementation baseline | Independent modernization prototype; not the official company website.

## Purpose and scope
Digital Market Presence pillar of the goD-P: demonstrate a clearer product and service discovery journey and quotation experience, then present it to Shutter 2000 Plus for review. The IMS is independent. Existing production site, DNS, hosting, listings and customer communication stay untouched. Company adoption, publication and any actual enquiry processing require approval. Prior analysis/strategy are context, not permission to publish unverified content. Keep public repo content sanitized.

| ID | Requirement | Acceptance intent |
|---|---|---|
| WEB-R01 | Responsive desktop/mobile navigation, home and company information | Clear routes, accessible navigation, no fabricated claims |
| WEB-R02 | Product browsing and detail pages | Structured data and stable slugs, product selection and quote path |
| WEB-R03 | Service and repair guidance | Clear next action, installation vs repair where validated |
| WEB-R04 | Project imagery or gallery | Approved assets only; neutral placeholders otherwise |
| WEB-R05 | Quotation/contact journey | Minimal form, server validation, explicit simulated submission; no real delivery |
| WEB-R06 | SEO, performance, accessibility and evaluation | Environment-aware index controls, measured baseline and prototype comparison |

Out of scope: ecommerce, payment, customer accounts, live stock lookup, price estimation, full CMS, CRM/IMS integration and production migration. No unsupported warranty, certification, price, statistics or testimonials. Never copy third-party assets without permission.

## Architecture (proposed)
Next.js App Router, TypeScript strict, Tailwind CSS, pnpm. Use Server Components for static content, Client Components only for real interaction. Use accessible native controls or selected shadcn/ui primitives if useful; shadcn is not a requirement for the website. Avoid introducing a database or server-side persistence for the prototype. Pin supported compatible dependencies after local verification, preferably reuse compatible IMS Node/pnpm toolchain if appropriate. Use Zod or equivalent shared validation for forms; any simulated server action/route accepts only explicit synthetic test payloads, does not persist or log customer details and cannot send messages. Real delivery is a distinct future authorization gate.

| ID | Design | Implementation boundary |
|---|---|---|
| WEB-A01 | `src/app/` routes, `src/components/{layout,sections,forms,ui}`, `src/content/` typed catalogue, `src/lib/{seo,validation}` | Static structured content first, explicit empty and not-found states |
| WEB-A02 | [Website design system](../design/design-system.md), accessible focus, semantic heading hierarchy, responsive image layout | Neutral branding until assets approved; mobile-first public pages |
| WEB-A03 | Local preview and production build | Preview noindex by default; no automatic deploy; robots alone not access control |
| WEB-A04 | CI with unit and browser smoke tests | Frozen install, lint/typecheck/test/build, Playwright; record actual outcomes |

## Sitemap and UI

In the Shutter 2000 workspace, see `website-guides/architecture/final-wireframe-implementation.md` for the Final Wireframe screen order, interaction rules, and acceptance checks.

Use Lucide (`lucide-react`) for UI icons in menus, galleries, and links. Accessible names belong to the interactive controls.

| Route | Main responsibility | Primary action |
|---|---|---|
| `/` | Homepage, company introduction, service and product discovery, and featured projects | Browse the preview or open Contact Us |
| `/#products` | Product directory on the homepage | Open one of six category details |
| `/products/[slug]` | Product details with ordered options and captioned media | View photos or open Contact Us |
| `/#services` | Service directory on the homepage | Open one of three service details |
| `/services/[slug]` | Smart access, repair and routine servicing, and door branding details | View service details or open Contact Us |
| `/projects` | Filterable project portfolio with a paginated grid and an image dialog | Browse projects and open an installation gallery |
| `/about` | Company profile and shared statistics | Open Contact Us |
| `/testimonials` | Review grid with the six approved original testimonials | Browse reviews or open Contact Us |
| `/contact` | Contact and showroom preview with disabled enquiry controls | Review the enquiry layout |
| `/preview` | Preview status and approval context | Return to the homepage |
| `/quote` (planned under WEB-011) | Simulated quotation request | Preview a validated synthetic request |

The Products and Services menus link to their detail routes. Their breadcrumbs return to the corresponding homepage directories. The Projects page supports project and category deep links. The preview uses sourced company and catalogue descriptions, labels historical figures as coming from the archived site, and uses placeholders for photos awaiting permissions. The footer and Contact Us share the archived office details. Product and service detail pages, Projects, and Testimonials use page-specific closing banners that explain what to have ready for an enquiry. All banners lead to Contact Us, which ends with the showroom section and has no quote banner. [WEB-011](https://github.com/shutter2000-digital/website/issues/11) tracks the accessible simulated form and server validation.

Use an accessible responsive header/footer, clear CTA and breadcrumbs where useful. Product record: internal stable slug, display name, category, description, verified features/options, image reference/alt, evidence status. Do not invent exact offerings. Maintain an evidence/asset register (source, date, owner, permission, status) privately for anything sensitive. The design system documents the preview theme and shared controls. Avoid unnecessary motion. Quote fields proposed: requested product/service, approximate requirements, optional test contact field only if genuinely needed for simulation; label demo, avoid asking visitors to enter real data, no live storage, no automatic routing. Validate on server, cap input, never log raw payload, render errors inline; no actual customer destination until approved.

## Evaluation and decisions
| ID | Scenario |
|---|---|
| WEB-T01 | Clean clone installs, builds, tests and starts with documented pinned tooling |
| WEB-T02 | Desktop/mobile navigation, keyboard focus, headings, labels and contrast |
| WEB-T03 | Product discovery, service route, unknown slug and direct deep link |
| WEB-T04 | Approved asset provenance, no unverified claims, placeholder clarity |
| WEB-T05 | Simulated quote validation, invalid/oversized input, no persistence/delivery |
| WEB-T06 | Preview index controls; metadata/canonical/sitemap appropriate to environment |
| WEB-T07 | Representative page performance/accessibility measurements, device and conditions logged |
| WEB-T08 | CI smoke on production build, no live integration or deploy |
| WEB-T09 | Comparable baseline vs prototype discovery/quote tasks, record actual timing and issues |
| WEB-T10 | Company walkthrough, feedback, adoption decision, handover and known gaps |

| Decision | Status |
|---|---|
| WEB-D01 | Product, services, wording and asset approval pending |
| WEB-D02 | Live destination, data retention and spam controls pending; simulation only |
| WEB-D03 | Hosting, domain, migration, indexability and ownership pending |
| WEB-D04 | Editing workflow and optional CMS pending demonstrated need |

Baseline findings should include URL/date, method, observation and limitations; do not invent Lighthouse scores, conversions or customer behavior. Compare using equivalent conditions. If company feedback is unavailable, report that explicitly. Foundation acceptance is not complete website acceptance.
