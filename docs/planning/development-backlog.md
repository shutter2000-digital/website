# WEB — Development backlog and implementation plan

Version 0.1.0 | Proposed team planning baseline | website only.

Source: [WEB design baseline](../../docs/architecture/website-design.md) and [AGENTS.md](../../AGENTS.md). M = mandatory for this proposed deliverable; S = optional after mandatory gates. Stable planning IDs are not GitHub issue numbers. Owners/reviewers are proposed. Confirm capacity and actual dates with team. Scope/approval gates remain open; use synthetic data and neutral placeholders. No live deployment or customer contact.

## Delivery gates

- Gate 1: Website foundation and clean-clone CI
- Gate 2: Product/service discovery and simulated quote journey
- Gate 3: SEO, usability, performance and adoption plan
- Gate 4: Company walkthrough and prototype handover

## 5. Implementation backlog

### Wave 1

| ID / issue | Epic | Owner / reviewer | Priority | Depends on |
|---|---|---|---|---|
| WEB-001 — Confirm website scope and content evidence | Planning | M5 / M1 | M | — |
| WEB-002 — Initialize Next.js App Router and tooling | Foundation | M6 / M8 | M | — |
| WEB-003 — Establish shared design tokens and accessible shell | Foundation | M5 / M6 | M | 002 |
| WEB-004 — Configure CI and preview-safe smoke tests | Quality | M8 / M6 | M | 002,003 |
| WEB-005 — Verify website foundation from clean clone | Quality | M6 / M8 | M | 002,003,004 |

#### Issue acceptance criteria

**WEB-001 — Confirm website scope and content evidence**

- Traceability: WEB-R01–06; WEB-D01–03.
- Acceptance: Record approved vs proposed content, baseline audit tasks, product/service evidence and asset permissions; no live publication.

**WEB-002 — Initialize Next.js App Router and tooling**

- Traceability: WEB-A01; WEB-T01.
- Acceptance: Create strict TypeScript App Router app with Tailwind, pinned supported Node/pnpm, lockfile, lint/typecheck/test/build scripts; replace starter UI with labeled preview shell.

**WEB-003 — Establish shared design tokens and accessible shell**

- Traceability: WEB-R01; WEB-T02.
- Acceptance: Responsive header/navigation/footer, skip link, accessible focus and semantic tokens; neutral placeholders; keyboard and narrow-screen smoke checks.

**WEB-004 — Configure CI and preview-safe smoke tests**

- Traceability: WEB-A04; WEB-T01/02/08.
- Acceptance: PR CI runs frozen install, lint, typecheck, unit tests, production build and Playwright smoke; no deployment, production domain or enquiry delivery.

**WEB-005 — Verify website foundation from clean clone**

- Traceability: WEB-T01/02/08.
- Acceptance: Document setup and actual versions; verify routes, responsive shell and CI evidence; reviewed PR with limitations; no claim of complete website.


### Wave 2

| ID / issue | Epic | Owner / reviewer | Priority | Depends on |
|---|---|---|---|---|
| WEB-006 — Audit existing site and define content inventory | Planning | M5 / M1 | M | 001 |
| WEB-007 — Build home and company information pages | Content | M6 / M5 | M | 005,006 |
| WEB-008 — Implement product catalogue and detail pages | Content | M6 / M5 | M | 005,006 |
| WEB-009 — Implement services and repair journey | Content | M6 / M5 | M | 005,006 |
| WEB-010 — Prepare projects gallery and asset permissions | Content | M5 / M6 | M | 006 |
| WEB-011 — Implement contact and quotation interface | Enquiry | M6 / M5 | M | 005,006 |
| WEB-012 — Verify discovery and simulated quotation journey | Quality | M8 / M5 | M | 007,008,009,010,011 |

#### Issue acceptance criteria

**WEB-006 — Audit existing site and define content inventory**

- Traceability: WEB-R01–06; WEB-T09.
- Acceptance: Record dated baseline URLs and observable issues; distinguish measurements and hypotheses; map approved content, missing assets and existing URL migration risks.

**WEB-007 — Build home and company information pages**

- Traceability: WEB-R01/02; WEB-T02.
- Acceptance: Responsive home and about pages with clear product/service and quotation pathways; use only validated claims or labeled placeholders.

**WEB-008 — Implement product catalogue and detail pages**

- Traceability: WEB-R02; WEB-T03.
- Acceptance: Typed content, stable slugs, browse and detail pages, not-found handling, accessible image alternatives; no price or warranty fabrication.

**WEB-009 — Implement services and repair journey**

- Traceability: WEB-R03; WEB-T03.
- Acceptance: Separate installation and repair/service guidance with clear contact/quote path and verified service information.

**WEB-010 — Prepare projects gallery and asset permissions**

- Traceability: WEB-R04; WEB-T04.
- Acceptance: Only approved images/attributions or neutral placeholders; no fabricated client projects or claims; gallery responsive and accessible.

**WEB-011 — Implement contact and quotation interface**

- Traceability: WEB-R05; WEB-T05.
- Acceptance: Accessible form with minimal fields, clear preview disclosure, server-side validation and explicit simulated confirmation; no collection, email or external submission.

**WEB-012 — Verify discovery and simulated quotation journey**

- Traceability: WEB-T02–05.
- Acceptance: Run mobile and desktop task-based smoke tests; record invalid input, unknown slug and accessibility checks; verify no live network delivery.


### Wave 3

| ID / issue | Epic | Owner / reviewer | Priority | Depends on |
|---|---|---|---|---|
| WEB-013 — Implement metadata and indexability controls | SEO | M6 / M5 | M | 007,008,009,011 |
| WEB-014 — Optimize image loading and responsive performance | Quality | M6 / M5 | M | 012 |
| WEB-015 — Run usability and accessibility evaluation | Quality | M5 / M8 | M | 012,013,014 |
| WEB-016 — Document adoption and enquiry delivery alternatives | Handover | M5 / M1 | M | 006,011,013 |

#### Issue acceptance criteria

**WEB-013 — Implement metadata and indexability controls**

- Traceability: WEB-R06; WEB-T06.
- Acceptance: Metadata, canonical URL plan, sitemap and robots behavior keyed to approved environment; preview noindex and protected if sensitive; no fake structured data.

**WEB-014 — Optimize image loading and responsive performance**

- Traceability: WEB-T07.
- Acceptance: Use licensed/approved or placeholder media, appropriate sizes and optimized delivery; measure representative pages; record environment and actual metrics.

**WEB-015 — Run usability and accessibility evaluation**

- Traceability: WEB-T02/07/09.
- Acceptance: Keyboard, labels, contrast, mobile layout, task completion and baseline comparison; record actual observations and failures, not assumed uplift.

**WEB-016 — Document adoption and enquiry delivery alternatives**

- Traceability: WEB-D01–04; WEB-T10.
- Acceptance: Compare managed hosting, ownership, maintenance, form delivery and spam protection; require permission for live collection, domain changes and indexing.


### Wave 4

| ID / issue | Epic | Owner / reviewer | Priority | Depends on |
|---|---|---|---|---|
| WEB-017 — Company walkthrough and prototype refinement | Handover | M5 / M6 | M | 015,016 |
| WEB-018 — Release candidate and academic evidence | Handover | M6 / M8 | M | 017 |
| WEB-019 — Evaluate optional CMS integration | Optional | M6 / M5 | S | 018 |

#### Issue acceptance criteria

**WEB-017 — Company walkthrough and prototype refinement**

- Traceability: WEB-T10.
- Acceptance: Seek company feedback and asset/content validation; log decisions and changes; if unavailable mark evaluation pending and deliver prototype.

**WEB-018 — Release candidate and academic evidence**

- Traceability: WEB-T01–10.
- Acceptance: Reviewed reproducible build, synthetic demonstration, setup/maintenance guide, measured test evidence and explicit non-production status; no deployment without approval.

**WEB-019 — Evaluate optional CMS integration**

- Traceability: WEB-D04.
- Acceptance: Document editing needs and alternatives only; implement CMS only through separate approved scope and privacy review.

## 6. Definition of ready and done

Ready: agreed owner, review, dependency or documented mock/scaffold boundary, explicit approval gates, test inputs. Done: reviewed PR, actual checks, evidence and limitations, relevant docs updated, no confidential data. Do not close an issue merely because code exists. A successful synthetic foundation does not establish company adoption. Record actual issue numbers in PR closure references. Keep status in GitHub project, not competing Markdown checklists.

## 7. Parallel work

Start human scope review and technical foundation in parallel. M8 provides shared CI/review capacity across all repositories, not all testing; each developer owns their tests. Keep one main task per person. Track academic evidence centrally, but keep confidential records private. Resolve approval decisions before any live deployment, contact, publishing or production data.
