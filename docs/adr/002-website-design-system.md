# ADR-002 — Central website theme

**Status** — Implemented for the preview. Brand palette approval is separate.

Use a CSS theme imported by the root stylesheet. CSS Modules read semantic properties directly, and Tailwind v4 utilities use the same properties through `@theme inline`. Keep the existing public, review, and footer surfaces independently adjustable. The shared offline footer stylesheet provides its own theme roles and locally hosted fonts.

Use small native controls with shadcn-compatible tokens. Keep the website independent of the IMS and use the existing framework, package tooling, and Lucide setup.

See the [design system](../design/design-system.md) for roles, component usage, and verification.
