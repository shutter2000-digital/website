# Website design system

The preview uses a light public theme and a distinct review shell. The design system builds on the shared tokens and accessible shell from [WEB-003](https://github.com/shutter2000-digital/website/issues/3).

## Theme and tokens

[The theme entry point](../../src/styles/theme.css) defines private `--palette-*` colors, maps them to roles, and exposes shared roles to Tailwind through `@theme inline`. Components use utilities such as `bg-background text-foreground` or CSS properties such as `var(--background)`. Several roles can share a palette value while remaining independently adjustable.

| Roles | Use |
| --- | --- |
| `background` / `foreground`, `card` / `card-foreground` | Public canvas and content panels |
| `primary`, `secondary`, `muted`, `accent` and their foregrounds | Filled action, outlined action surface, subdued region, and interaction highlight |
| `border`, `border-subtle`, `input`, `control-border` | Structural edge, divider, field edge, and button edge |
| `ring`, `link-ring`, `footer-ring` | Keyboard focus on public controls, links, main content, and the inverted footer |
| `control-disabled`, `control-selected`, `gallery-control-hover` and their foregrounds | Control states with context-specific treatment |
| `header-menu-background`, `header-menu-highlight` | Solid white desktop disclosure panels and mobile navigation, with a light red tint on hovered or keyboard-focused dropdown rows |
| `testimonial-card-highlight`, `testimonial-card-background` | Translucent blush gradient for shared testimonial cards |
| `product-card-background`, `product-card-foreground`, `product-card-scrim`, `product-card-label-background` | Product tile fallback surface, white text and focus outline, photo contrast, and red category label |
| `services-background`, `services-foreground`, `services-muted-foreground`, `services-divider`, `services-hover` | White homepage service directory, dark headings, muted copy, subtle dividers, and light gray card highlight |
| `statistics-background` | Warm paper with a subtle brand-red tint for the shared company statistics strip |
| `quote-background`, `quote-foreground`, `quote-scrim` | Quote banner fallback surface, text and focus outline, and contrast over the image |
| `featured-project-tile-background`, `featured-project-tile-foreground`, `featured-project-tile-scrim` | Featured project tile fallback, white copy and focus outline, and dark photo overlay |
| `photo-heading-background`, `photo-heading-foreground`, `photo-heading-scrim` | Photo heading fallback surface, white text, and the dark gradient |
| `breadcrumb-photo-background`, `breadcrumb-photo-foreground` | Translucent black breadcrumb strip and muted light links over the masthead photo |
| Header, masthead, popover, preview, skip-link, media, viewer, and footer roles | Surfaces and content with independent visual requirements |
| `success`, `warning`, `info`, `destructive` and their foregrounds | Labeled feedback states |

Filled primary actions use `#dc1a22` with white labels. Hover uses `#b9141b`.

The theme imports the [shared footer stylesheet](../../src/components/layout/site-footer.css) for its inverted palette, local Inter and Space Mono fonts, and hover and focus transitions. The link underline appears immediately with reduced motion. The footer renders the transparent company logo in white and links it to Home. The shared footer data provides the company description, social links, contact details, and copyright. The hotline appears as text.

## Typography, spacing, and motion

- Public pages use Arial with a shared fluid heading scale. The review shell uses Tailwind's system sans stack. Use semantic headings and keep heading roles independent of visual size.
- Use Tailwind's existing spacing scale for common gaps and padding. Use the theme gutter, section spacing, content width, and control height across the public layouts. Keep grid breakpoints, narrower layouts, media ratios, and footer layout in their owning stylesheets.
- Public controls and panels use square edges and flat surfaces. The preview guide and skip link use Tailwind radii. Use the existing radius and shadow scales when a reviewed design needs them.
- Keep transitions short and local to the interaction. The project preview honors reduced motion and hover capability in its existing client logic.

The sticky header uses a transparent company logo linking to Home and Inter navigation. It uses a 30% white surface at the top and solid white after scrolling or while the mobile menu is open. Desktop disclosures and the mobile menu use solid white. Dropdown rows use a light red background on hover and keyboard focus. The header height sets the in-page scroll offset. The top-level links, **Menu**, and **Contact Us** use `0.8rem` labels, while disclosure links use `.875rem`. A 1 px underline tracks hover, focus, and current or expanded state. Desktop panels align with their triggers and support hover, click, and keyboard activation. Mobile disclosures support tap and keyboard activation.

Desktop dropdowns scroll within short viewports and draw the link focus ring inside each row. In landscape below `30rem` in height, the photo viewer uses less padding and a shorter image stage so the captions and thumbnail controls can fit above the fold.

The [WEB-014](https://github.com/shutter2000-digital/website/issues/14) layout review covered the fourteen content routes, the preview guide and a 404 at widths from 320 to 1440 px using Playwright 1.65.1 with Chromium. The original Products dropdown placed its final link at 310 px in a 280 px viewport at 820 px wide. At 568 × 320, the gallery thumbnails extended below the dialog's visible area. Browser regression tests exercise keyboard navigation and photo controls at these sizes.

The full-width homepage hero pairs a Georgia headline with a red quote action and a project text link. It uses the Norfolk home photograph approved for the prototype, with the image extending behind the header and fading into the copy area.

Home and About Us share a compact, full-width statistics strip on a tinted warm paper surface. Center the figures at a maximum width of `64rem` within the standard gutters. Use the Georgia display stack for lining, tabular numerals and local Inter for uppercase labels with moderate letter spacing. Use four columns from `48rem` and a two-by-two grid below, with thin dividers between figures. The figures come from the archived company website.

The figures count up together once over 900 ms when the grid first enters the viewport. Show the final values immediately with reduced motion or JavaScript disabled. Assistive technology always gets the final values.

Page photo headings use Georgia over a full-width decorative image with a dark gradient. The masthead preloads its image and uses an `h1`. The two homepage directories use text headings.

Place the breadcrumb directly below the summary in a thin, full-width strip using 32% black over the bottom edge of the masthead photo. Leave `0.25rem` of padding beneath the trail inside the strip for its keyboard focus outline. For a text-only masthead, the trail shares the plain surface. Align the heading, summary, and first breadcrumb link at a shared left inset of `clamp(var(--site-gutter), 12.5vw - 3rem, 6rem)`. Use uppercase Space Mono, subdued slash separators, and a `1.75rem` minimum link height. Let long trails wrap with their separators. Use an ordered list in a named navigation landmark and mark the final item as the current page. Use white for the current page and keyboard focus outline over the photo and the main text color on the plain masthead.

The Projects portfolio uses the shared photo masthead and Georgia card titles. The gallery shifts to staggered columns with landscape and square covers at `48rem`. Covers start slightly muted and return to full colour on hover or keyboard focus. Pointer hover gently scales the photo inside its frame and the caption rule turns brand red; keyboard focus uses the same rule accent and the shared focus outline. A standalone white magnifier sits in the lower-right corner of the photo. Reduced motion disables scaling, transitions, and hover photo cycling. The whole card opens the gallery; the magnifier is decorative.

Product options alternate the copy and photo sides from `48rem` and stack copy above the photo on narrow screens. Categories with multiple options include a wrapping list of links that jump to each option beneath the sticky header. Product photos use the Projects hover treatment and standalone magnifier. Selecting the cover opens the full gallery. Gallery navigation controls appear in the photo dialog.

Home and About Us use the shared [SectionHeading](../../src/components/ui/section-heading.tsx) for their main content sections. It uses centered, regular-weight Georgia with a short divider below and italicizes the final word of multiword titles. This treatment does not apply to the hero, masthead, card titles, repair callout, or closing quote banner.

Under **What we do** and **What we offer**, center the introductions adapted from the archived homepage and limit each paragraph to `65ch`. The first describes what the company makes and the services it provides; the second introduces the product range and support.

On About Us, center **Who We Are** above the centered company-profile paragraph. From 1024 px, use four progressively shorter lines within a `54rem` measure; below that, let the paragraph wrap naturally. Set the archived Sinhala quotation below it in a notice box that spans the section’s content width, with a pale brand-red background and border, dark text, and 15 px rounded corners. Use no visible caption. Keep the notice to three lines or fewer from 1200 px and let it wrap naturally on smaller screens. Use a smaller heading scale for **Vision**, **Mission**, **What sets us apart?**, and **Australian Technology**. Center their descriptions in a column no wider than `54ch`.

The homepage service directory pairs dark serif card titles and muted descriptions with a white surface. Brand-red Lucide icons use a 56–64 px square footprint. Smart access uses a smartphone, repair uses a spanner inside a square, and branding uses a paintbrush inside a shutter outline with horizontal slats. Three full-card links sit in columns from `48rem` and stack at narrower widths. A thin top rule marks each card. Center the decorative service icon above the centered title and description. The full card remains a link without a separate arrow. Hover and keyboard focus tint the card light gray and underline its title. The shared dark outline marks keyboard focus.

Below the homepage service cards, the white repair callout uses a large semibold heading in the site’s Arial stack, a vertical brand-red rule, and a short explanation. The copy and actions stack below `48rem` and sit side by side from `48rem`. Use the square primary button with a decorative Lucide Phone icon and a muted red preview state. Explain why calls are unavailable and keep **See repair services** underlined and keyboard accessible.

The homepage product directory uses six full-bleed photo tiles. Place the red category label, white Cormorant Garamond title, Inter description, and underlined Space Mono **Explore product** action with a Lucide arrow at the lower left over a dark gradient. Set the last word of multiword titles on an italic line. The whole tile is one link with an inset white keyboard focus outline. On pointer hover, the photo scales to 103% inside the tile while the text stays in place. Reduced motion suppresses the zoom. Keep the `76rem` maximum grid width, existing gutters, and tile height of `clamp(24rem, 31vw, 33rem)`. Show one column below `40rem`, two from `40rem`, and three from `62rem`.

The homepage Featured Projects section uses a visible centered heading on white, with white gutters around the photo tiles. The three tiles stack below `48rem` and share a row from `48rem`. Use a dark photo overlay behind the white Cormorant Garamond headings, Space Mono details, and underlined **View project** action with a Lucide arrow. Use a dark red label with white text and an inset white keyboard outline. Zoom the photo on pointer hover when motion is allowed. Label illustrative covers until cleared project photos are supplied.

The homepage carousel and Testimonials page use the same cards: a translucent blush surface, centered italic Georgia quotes, and uppercase Space Mono bylines beneath a short red rule. Both use the six original quotes and bylines. The carousel displays one card below 768 px and two from 768 px. Wrapping arrows and page dots share the position with touch, trackpad, and keyboard scrolling. Reduced motion switches pages instantly.

The Testimonials page uses the existing illustrative residential gate image in the shared masthead and shows all six cards in a static grid. Use smaller quotes (`1rem` to `1.125rem`) and tighter padding (`1.25rem` to `1.75rem`) in the grid without changing the carousel. Use one column below `36rem`, two from `36rem`, and three from `64rem` so long quotes have room to wrap. Keep ratings and source links out of the cards unless verified separately. The shared quote banner follows the reviews and links to Contact Us.

The full-width strip displays the 21 approved partner marks from the earlier prototype. It loops right to left in two minutes with faded edges and exposes one list to assistive technology. With reduced motion it displays a static grid.

Public pages other than Contact Us close with the shared full-width quote banner. Use a decorative roller-door image and scrim, an uppercase Space Mono label above a light Cormorant Garamond heading, and a short Inter paragraph. Set the last phrase of the heading on its own italic line and place a thin rule below it. Home and About Us share **Begin your project** and **Let’s bring your plans to life together.** Product details, service details, Projects, and Testimonials each use copy and an action label specific to the page. Use a red primary action with an uppercase Space Mono label, a Lucide arrow, and a white keyboard focus outline. Every action opens Contact Us, where the showroom section leads directly into the footer. [Cormorant Garamond font license](../../public/fonts/OFL-cormorant-garamond.txt)

The Smart Access detail uses Georgia display headings, the `smart-access-surface` paper background for the feature topics, and the primary red compatibility action. Its illustrative `16:10` introduction photo uses a static figure with a caption. From 768 px, the image sits to the right of the introduction in the wider column. On narrower screens the introduction and action come first.

The repair and branding details use the product cover treatment. Repair shares the Smart Access split layout, with serif headings, a wider photo column, and a warm topics section. Its generated close-up of the door mechanism is identified as illustrative in the photo dialog. Branding uses archived shutter graphics. The standalone magnifier opens the gallery, with captions and any navigation confined to the dialog.

## Components and accessibility

- Use [Button and ButtonLink](../../src/components/ui/button.tsx) for working and navigational actions respectively. Use `primary` for the main action and `outline` for a supporting action. Use `size="icon"` for square outlined icon buttons and `gallery` for scroll-gallery controls. Use native `disabled` and `aria-pressed` as appropriate. Preserve native links for fragment jumps.
- Use [Input, Textarea, FieldLabel, FieldHint, and FieldError](../../src/components/ui/field.tsx) for fields. Associate labels through nesting or `htmlFor` and an ID. Set `aria-invalid` when validation fails and associate hints and errors with `aria-describedby`. Contact accepts sample values in a non-submitting preview.
- Pair status colors with text. Keep keyboard focus visible on each surface, preserve focus when closing the viewer or navigation, and use named Lucide imports with inherited color. Decorative SVGs use `aria-hidden="true"` and `focusable="false"`. Icon-only controls need accessible names.
- Keep native disclosures, the photo viewer, and scroll galleries in their current components. Shadcn token names make future adoption possible. Review one component and its dependencies when a specific interaction warrants it.

### Contact Us

Keep the photo masthead, contact details and enquiry columns, showroom, and footer in that order. Use Cormorant Garamond for section headings, Space Mono for contact detail labels and actions, and Inter for detail values, form labels, and the preview notice. Keep contact information unboxed. Follow the introduction with ruled address and phone groups that sit side by side when space allows, then a full-width email group. Place the enquiry heading, preview notice, fields, and action inside one square muted panel with white fields. Send message uses pale brand red while required details are missing or invalid and solid primary red when ready. The preview never submits data. The contact information uses a short, paraphrased service introduction from the [existing Contact Us page](https://www.shutter2000.com/contact-roller-door-repair-and-services). Keep the active Google Maps link in the shared square primary style. The dark showroom pairs the address and directions link with a titled, lazy-loaded Google map. The directions link opens in a new tab and remains available if the embed cannot load. The contact and showroom columns stack below `48rem`, and the enquiry fields use one column below `36rem`.

## Change and verify the theme

1. Review the semantic role and its callers before editing the palette or the role mapping. Update paired foregrounds and interaction states together. Add a separate role when two surfaces need independent changes.
2. Open `/design-system` under `pnpm dev` for palette, semantic colors, typography, field, control, focus, and status examples. The route uses synthetic data and returns 404 from the production build.
3. Run `pnpm lint` and the [repository checks](../../README.md#verify-a-checkout). Compare desktop and mobile rendering, keyboard focus, reduced motion, and contrast. Update this guide and the wireframe implementation guide wherever a documented rule changes.

The [color check](../../scripts/check-ui-colors.mjs) covers authored CSS declarations and literal component styles and utilities. Use semantic classes in a typed map for data-driven states. Keep computed styling tied to semantic CSS properties. Review computed values and asset colors by inspection. Brand marks and photos keep their authored colors. Document any further exception with its file and reason.
