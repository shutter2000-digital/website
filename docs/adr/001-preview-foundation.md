# ADR-001 — Local website development preview

**Status** — Implemented for the foundation. Company validation and adoption remain pending.

Use the Next.js App Router with strict TypeScript and a pinned pnpm lockfile. Reuse Node.js 24.23.0 and pnpm 11.9.0 because they support the framework and test dependencies. Render the shared layout and static preview pages as Server Components. Tailwind CSS and shared semantic tokens provide a neutral mobile-first theme.

The home page and preview guide give real destinations to the shared navigation and allow desktop and narrow-viewport tests to exercise it. Use a native skip link and a focusable main landmark. The preview uses neutral copy while WEB-001 confirms company content and asset permissions.

Apply `noindex, nofollow` metadata and disallow crawling in `robots.txt` by default. Use local loopback servers for development and smoke tests. Use hosting access controls for private previews. [WEB-013](https://github.com/shutter2000-digital/website/issues/13) supplies the optional canonical URLs and sitemap through the [build-time indexing configuration](../../README.md#search-metadata-and-indexing). Public indexing, real enquiry handling, and deployment depend on the content and adoption decisions in the [design baseline](../architecture/website-design.md).

The checks use a frozen install, ESLint, Next.js type generation with TypeScript, Vitest, a production build, and Playwright. Apply the Next.js Core Web Vitals rules directly through the framework plugin so the lint stack can use the supported ESLint 10 release and satisfy its declared peer ranges. Browser smoke runs against the local production build using desktop and narrow-width Chromium configurations.
