import { expect, test } from "@playwright/test";

test("shows the full-bleed hero photograph and keeps its actions keyboard accessible", async ({ page }) => {
  await page.goto("/");

  const hero = page.getByRole("region", { name: "The ultimate roller door experts." });
  const image = hero.getByRole("img", { name: "Modern house at dusk with a lit entrance and a dark roller garage door" });
  const quote = hero.getByRole("link", { name: "Get a Quote", exact: true });
  const projects = hero.getByRole("link", { name: "Our Projects", exact: true });

  await expect(hero.getByRole("paragraph")).toHaveText([
    "Shutter 2000 Plus",
    "We manufacture roller doors, shutters, gates and accessories for homes, businesses and industrial sites in Sri Lanka and abroad.",
    "Our roller doors use Australian technology. Ask us about controlling compatible gates from your phone.",
  ]);
  await expect(image).toHaveAttribute("src", /norfolk-homepage-hero\.png/);
  await image.evaluate((element: HTMLImageElement) => element.decode());
  await expect(quote).toHaveCSS("background-color", "rgb(220, 26, 34)");
  await expect(quote).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect(page.getByRole("region", { name: /company-name notice/i })).toHaveCount(0);
  await expect(page.locator('main [lang="si"]')).toHaveCount(0);
  await expect(page.getByText("Sinhala company-name notice pending", { exact: true })).toHaveCount(0);

  const viewportWidth = page.viewportSize()!.width;
  const section = (await hero.boundingBox())!;
  const photo = (await image.boundingBox())!;
  const statistics = (await page.getByRole("region", { name: "Company statistics" }).boundingBox())!;
  expect(section.x).toBe(0);
  expect(section.width).toBe(viewportWidth);
  expect(statistics.y).toBeCloseTo(section.y + section.height);
  expect(photo.x).toBe(0);
  expect(photo.y).toBe(0);
  expect(photo.width / section.width).toBeCloseTo(1671 / 1390, 2);
  if (viewportWidth >= 768) {
    expect(photo.y + photo.height).toBe(section.y + section.height);
  } else {
    expect(section.width / photo.height).toBeCloseTo(1390 / 941, 2);
    const title = (await hero.getByRole("heading", { level: 1 }).boundingBox())!;
    expect(title.y).toBeGreaterThanOrEqual(photo.y + photo.height);
  }

  await quote.focus();
  await page.keyboard.press("Tab");
  await expect(projects).toBeFocused();
  await expect(projects).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Shift+Tab");
  await expect(quote).toBeFocused();
  await expect(quote).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/contact$/);

  await page.goBack();
  await projects.press("Enter");
  await expect(page).toHaveURL(/\/projects$/);
});

test("fits the homepage hero below the navbar at desktop and phone heights", async ({ page }) => {
  for (const [width, height] of [[320, 568], [390, 844], [568, 320], [667, 375], [820, 560], [1024, 600], [1440, 768], [1920, 900]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const header = (await page.getByRole("banner").boundingBox())!;
    const hero = page.getByRole("region", { name: "The ultimate roller door experts." });
    const section = (await hero.boundingBox())!;
    const quote = (await hero.getByRole("link", { name: "Get a Quote" }).boundingBox())!;
    const projects = (await hero.getByRole("link", { name: "Our Projects" }).boundingBox())!;
    expect(section.y, `${width} × ${height} hero start`).toBeCloseTo(header.y + header.height);
    expect(section.y + section.height, `${width} × ${height} hero end`).toBeLessThanOrEqual(height + 1);
    expect(Math.max(quote.y + quote.height, projects.y + projects.height), `${width} × ${height} links`).toBeLessThanOrEqual(height);
    await expect(hero.getByRole("heading", { level: 1 })).toHaveCSS("font-family", /^"Cormorant Garamond",/);
    await expect(hero.getByRole("paragraph").last()).toHaveCSS("font-family", /^Inter,/);
  }
});

test("shows the closing quote banner and opens Contact Us by keyboard", async ({ page }) => {
  await page.goto("/");

  const banner = page.getByRole("region", { name: "Let’s bring your plans to life together.", exact: true });
  const photo = banner.locator("img");
  const contact = banner.getByRole("link", { name: "Contact us", exact: true });

  await banner.scrollIntoViewIfNeeded();
  await expect(photo).toHaveAttribute("alt", "");
  await expect(photo).toHaveAttribute("src", /home-quote-roller-door\.webp/);
  await photo.evaluate((element: HTMLImageElement) => element.decode());
  const section = (await banner.boundingBox())!;
  expect(section.x).toBe(0);
  expect(section.width).toBe(page.viewportSize()!.width);
  expect(await photo.boundingBox()).toEqual(section);

  const eyebrow = banner.getByText("Begin your project", { exact: true });
  const description = banner.getByText("Tell us about your home, commercial build, or development. We’ll walk you through the roller door, shutter, and gate options, help you choose what suits your space, and provide a clear quote.");
  const heading = banner.getByRole("heading", { level: 2 });
  await expect(eyebrow).toHaveCSS("text-transform", "uppercase");
  await expect(heading.locator("em")).toHaveText("together.");
  await expect(heading.locator("em")).toHaveCSS("font-style", "italic");
  await expect(heading.locator("em")).toHaveCSS("display", "block");
  await expect(heading).toHaveCSS("font-family", /Cormorant Garamond/);
  await expect(heading).toHaveCSS("font-weight", "300");
  expect(await heading.evaluate(async () => (await document.fonts.load('300 1rem "Cormorant Garamond"')).length)).toBe(1);
  await expect(description).toHaveCSS("font-family", /Inter/);
  await expect(contact).toHaveCSS("font-family", /Space Mono/);
  await expect(contact).toHaveAttribute("href", "/contact");
  await contact.focus();
  await expect(contact).toBeFocused();
  await expect(contact).toHaveCSS("outline-color", "rgb(255, 255, 255)");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1, name: "Contact Us", exact: true })).toBeVisible();
});

test("shows the featured projects heading and three dark photo tiles on a white section", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const featured = page.getByRole("region", { name: "Featured Projects" });
  const heading = featured.getByRole("heading", { name: "Featured Projects", level: 2 });
  const titles = featured.getByRole("heading", { level: 3 });
  const tiles = featured.getByRole("link");
  await expect(heading).toBeVisible();
  expect((await heading.boundingBox())!.height).toBeGreaterThan(16);
  await expect(featured).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(titles).toHaveText(["Cinnamon Life", "One Galle Face", "Softlogic"]);
  await expect(tiles).toHaveCount(3);
  await expect(featured.getByRole("button")).toHaveCount(0);
  await expect(featured.getByRole("status")).toHaveCount(0);
  await expect(featured.getByText("Illustrative photo")).toHaveCount(0);
  await expect(featured.getByText("Roller shutter door", { exact: true })).toHaveCount(2);
  await expect(featured.getByText("Retractable gate", { exact: true })).toBeVisible();
  await expect(tiles.first().locator("img")).toHaveAttribute("src", /cinnamon-life-shutter\.webp/);
  await expect(titles.first()).toHaveCSS("font-family", /Cormorant Garamond/);
  await expect(titles.first()).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect(titles.first().locator("em")).toHaveCSS("font-style", "italic");
  for (const tile of await tiles.all()) {
    await tile.scrollIntoViewIfNeeded();
    await expect(tile).toHaveCSS("background-color", "rgb(17, 17, 17)");
    const image = tile.locator("img");
    await expect(image).toHaveAttribute("src", /%2Fimages%2Fprojects%2F/);
    await expect.poll(() => image.evaluate((photo: HTMLImageElement) => photo.complete && photo.naturalWidth > 0)).toBe(true);
    await expect(image).toHaveCSS("object-fit", "cover");
    await expect(image).toHaveCSS("transition-duration", "0s");
    await expect(tile.locator("svg.lucide-arrow-right")).toBeVisible();
  }

  const first = tiles.first();
  await first.focus();
  await expect(first).toHaveCSS("outline-style", "solid");
  await expect(first).toHaveCSS("outline-color", "rgb(255, 255, 255)");
  await page.keyboard.press("Tab");
  await expect(tiles.nth(1)).toBeFocused();

  const firstImage = first.locator("img");
  await first.hover();
  await expect(firstImage).toHaveCSS("transform", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(firstImage).toHaveCSS("transform", "matrix(1.03, 0, 0, 1.03, 0, 0)");
});

test("pages through the landing-page testimonials with wrapping arrows and dots", async ({ page }) => {
  await page.goto("/");

  const carousel = page.getByRole("group", { name: "Testimonial carousel" });
  const track = carousel.getByRole("list", { name: "Customer testimonials" });
  const dots = carousel.getByRole("button", { name: /^Show testimonial page/ });
  const previous = carousel.getByRole("button", { name: "Previous testimonials" });
  const next = carousel.getByRole("button", { name: "Next testimonials" });
  const columns = page.viewportSize()!.width >= 768 ? 2 : 1;
  const pageCount = 6 / columns;
  const distanceFrom = (index: number) => track.evaluate((list, i) =>
    Math.abs(list.scrollLeft - (list.children[i] as HTMLElement).offsetLeft), index);

  await expect(carousel.getByRole("list")).toHaveCount(1);
  await expect(track.getByRole("listitem")).toHaveCount(6);
  await expect(track).toHaveCSS("animation-name", "none");
  await expect(dots).toHaveCount(pageCount);
  await expect(dots.first()).toHaveAttribute("aria-current", "true");

  await previous.click();
  await expect(dots.last()).toHaveAttribute("aria-current", "true");
  await expect.poll(() => distanceFrom(6 - columns)).toBeLessThanOrEqual(1);
  await next.click();
  await expect(dots.first()).toHaveAttribute("aria-current", "true");
  await expect.poll(() => distanceFrom(0)).toBeLessThanOrEqual(1);

  await dots.nth(1).press("Enter");
  await expect(dots.nth(1)).toBeFocused();
  await expect(dots.nth(1)).toHaveAttribute("aria-current", "true");
  await expect.poll(() => distanceFrom(columns)).toBeLessThanOrEqual(1);
  await next.click();
  await expect(dots.nth(2)).toHaveAttribute("aria-current", "true");
  await expect.poll(() => distanceFrom(columns * 2)).toBeLessThanOrEqual(1);
});

test("preserves the current review across the breakpoint and honors reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 767, height: 900 });
  await page.goto("/");

  const section = page.getByRole("region", { name: "What customers say" });
  const carousel = section.getByRole("group", { name: "Testimonial carousel" });
  const track = carousel.getByRole("list", { name: "Customer testimonials" });
  const dots = carousel.getByRole("button", { name: /^Show testimonial page/ });
  const distanceFrom = (index: number) => track.evaluate((list, i) =>
    Math.abs(list.scrollLeft - (list.children[i] as HTMLElement).offsetLeft), index);

  await expect(track).toHaveCSS("scroll-behavior", "auto");
  await dots.nth(2).click();
  await track.press("ArrowRight");
  await expect(track).toBeFocused();
  await expect(dots.nth(3)).toHaveAttribute("aria-current", "true");
  await expect.poll(() => distanceFrom(3)).toBeLessThanOrEqual(1);

  await page.setViewportSize({ width: 768, height: 900 });
  await expect(dots).toHaveCount(3);
  await expect(dots.nth(1)).toHaveAttribute("aria-current", "true");
  await expect.poll(() => distanceFrom(2)).toBeLessThanOrEqual(1);
  await page.setViewportSize({ width: 767, height: 900 });
  await expect(dots).toHaveCount(6);
  await expect(dots.nth(2)).toHaveAttribute("aria-current", "true");
  await expect.poll(() => distanceFrom(2)).toBeLessThanOrEqual(1);

  await section.getByRole("link", { name: "View more testimonials" }).press("Enter");
  await expect(page).toHaveURL("/testimonials");
});

test("snaps touch swipes to a single testimonial and updates the current dot", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, hasTouch: true, viewport: { width: 390, height: 844 } });
  try {
    await page.goto("/");
    const carousel = page.getByRole("group", { name: "Testimonial carousel" });
    const track = carousel.getByRole("list", { name: "Customer testimonials" });
    const dots = carousel.getByRole("button", { name: /^Show testimonial page/ });
    await expect(dots).toHaveCount(6);
    await track.scrollIntoViewIfNeeded();

    const bounds = (await track.boundingBox())!;
    const x = Math.round(bounds.x + bounds.width * .9);
    const y = Math.round(bounds.y + bounds.height / 2);
    const distance = bounds.width * .72;
    const session = await page.context().newCDPSession(page);
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let step = 1; step <= 16; step++) {
      await session.send("Input.dispatchTouchEvent", {
        type: "touchMove", touchPoints: [{ x: x - distance * step / 16, y }],
      });
      await page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => done())));
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await expect(dots.nth(1)).toHaveAttribute("aria-current", "true");
    await expect.poll(() => track.evaluate((list) =>
      Math.abs(list.scrollLeft - (list.children[1] as HTMLElement).offsetLeft))).toBeLessThanOrEqual(1);
  } finally {
    await page.close();
  }
});

test("loops partner logos from right to left with faded edges", async ({ page }) => {
  await page.goto("/");

  const partners = page.getByRole("region", { name: "Partners we’ve worked with" });
  const logos = partners.getByRole("img");
  const track = partners.locator("#partner-logo-track");
  const viewport = track.locator("..");
  await expect(partners.getByRole("paragraph")).toHaveText(/From shops and hotels to public spaces,/);
  await expect(partners.getByRole("button")).toHaveCount(0);
  await expect(partners.getByRole("list")).toHaveCount(1);
  await expect(viewport).toHaveCSS("mask-image", /^linear-gradient\(to right,/);
  await expect(logos).toHaveCount(21);
  await expect(logos.nth(7)).toHaveAccessibleName("Mövenpick Hotel Colombo");
  await expect(track.locator("img")).toHaveCount(42);
  await logos.evaluateAll((images) => Promise.all(images.map((image) => (image as HTMLImageElement).decode())));

  const trackLeft = () => track.evaluate((element) => element.getBoundingClientRect().left);
  const start = await trackLeft();
  await expect.poll(trackLeft).toBeLessThan(start - 1);

  const loop = await track.evaluate((element) => {
    const [original, repeat] = element.children;
    const [animation] = element.getAnimations();
    animation.pause();
    const timing = animation.effect!.getComputedTiming();
    const duration = Number(timing.duration);
    const first = original.children[0];
    const second = original.children[1];
    const nextFirst = repeat.children[0];
    const gap = second.getBoundingClientRect().left - first.getBoundingClientRect().right;
    const seamGap = nextFirst.getBoundingClientRect().left - original.lastElementChild!.getBoundingClientRect().right;
    animation.currentTime = duration - 0.1;
    const beforeWrap = nextFirst.getBoundingClientRect().left;
    animation.currentTime = duration + 0.1;
    const afterWrap = first.getBoundingClientRect().left;
    return { duration, infinite: timing.iterations === Infinity, gap, seamGap, shift: afterWrap - beforeWrap };
  });
  expect(loop.duration).toBe(120_000);
  expect(loop.infinite).toBe(true);
  expect(loop.seamGap).toBeCloseTo(loop.gap, 1);
  expect(Math.abs(loop.shift)).toBeLessThan(0.5);
});

test("shows a static grid of all partner logos with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const partners = page.getByRole("region", { name: "Partners we’ve worked with" });
  const logos = partners.getByRole("img");
  const track = partners.locator("#partner-logo-track");
  await expect(logos).toHaveCount(21);
  await expect(partners.getByRole("button")).toHaveCount(0);
  await expect(track).toHaveCSS("animation-name", "none");
  await expect(track.locator("..")).toHaveCSS("mask-image", "none");
  await expect(logos.last()).toBeVisible();
  expect((await logos.last().boundingBox())!.y).toBeGreaterThan((await logos.first().boundingBox())!.y);
});

test("uses the same centered style for the five homepage section headings", async ({ page }) => {
  await page.goto("/");

  const main = page.getByRole("main");
  const headingNames = [
    "What we do",
    "What we offer",
    "Featured Projects",
    "What customers say",
    "Partners we’ve worked with",
  ];
  const reference = main.getByRole("heading", { level: 2, name: "What we offer", exact: true });
  await expect(reference).toHaveCSS("font-family", /^"Cormorant Garamond",/);
  await expect(reference).toHaveCSS("font-weight", "400");
  const font = await reference.evaluate((element) => getComputedStyle(element).font);

  for (const name of headingNames) {
    const heading = main.getByRole("heading", { level: 2, name, exact: true });
    await expect(heading).toBeVisible();
    await expect(heading).toHaveCSS("text-align", "center");
    await expect(heading).toHaveCSS("text-transform", "none");
    await expect(heading).toHaveCSS("font", font);
    const emphasis = heading.locator("em");
    await expect(emphasis).toHaveText(name.split(" ").at(-1)!);
    await expect(emphasis).toHaveCSS("font-style", "italic");
    expect(await heading.evaluate((element) => getComputedStyle(element, "::after").height)).toBe("2px");
  }
});

test("fits the featured project tiles, testimonial cards, and logo slideshow without page overflow", async ({ page }) => {
  await page.goto("/");

  const projects = page.getByRole("region", { name: "Featured Projects" }).getByRole("list");
  const testimonialSection = page.getByRole("region", { name: "What customers say" });
  const testimonials = testimonialSection.getByRole("list", { name: "Customer testimonials" });
  const more = testimonialSection.getByRole("link", { name: "View more testimonials" });
  const firstTestimonial = testimonials.getByRole("listitem").first().locator("figure");
  const author = firstTestimonial.locator("figcaption");
  const partnerTrack = page.locator("#partner-logo-track");
  await expect(testimonialSection).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(testimonialSection).toHaveCSS("background-image", "none");
  await expect(firstTestimonial).toHaveCSS("text-align", "center");
  await expect(firstTestimonial).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(firstTestimonial).toHaveCSS("background-image", "linear-gradient(145deg, rgba(245, 236, 237, 0.74) 8%, rgba(239, 229, 230, 0.85))");
  await expect(firstTestimonial).toHaveCSS("backdrop-filter", "blur(12px)");
  await expect(firstTestimonial).toHaveCSS("box-shadow", /inset/);
  await expect(firstTestimonial).toHaveCSS("border-top-color", "rgb(216, 216, 216)");
  await expect(firstTestimonial).toHaveCSS("border-top-left-radius", "0px");
  await expect(author).toHaveCSS("font-family", /^"Space Mono",/);
  await expect(author).toHaveCSS("text-transform", "uppercase");
  expect(await author.evaluate((element) => getComputedStyle(element, "::before").backgroundColor)).toBe("rgb(220, 26, 34)");

  for (const [width, projectColumns, logoColumns] of [
    [320, 1, 2],
    [390, 1, 2],
    [576, 1, 3],
    [767, 1, 3],
    [768, 3, 4],
    [992, 3, 5],
    [1440, 3, 6],
    [1920, 3, 8],
  ] as const) {
    await page.setViewportSize({ width, height: 900 });
    const projectLayout = await projects.evaluate((list) => {
      const tiles = Array.from(list.children, (item) => item.getBoundingClientRect());
      return {
        columns: tiles.filter((tile) => tile.top === tiles[0].top).length,
        widths: tiles.map((tile) => tile.width),
        overflow: list.scrollWidth - list.clientWidth,
      };
    });
    expect(projectLayout.columns, `Project columns at ${width}px`).toBe(projectColumns);
    expect(Math.max(...projectLayout.widths) - Math.min(...projectLayout.widths)).toBeLessThanOrEqual(1);
    expect(projectLayout.overflow).toBe(0);

    const { cardsInView, nameTops } = await testimonials.evaluate((list) => {
      const viewport = list.getBoundingClientRect();
      const items = Array.from(list.children);
      const cardsInView = items.filter((item) => {
        const card = item.getBoundingClientRect();
        return card.left >= viewport.left - 1 && card.right <= viewport.right + 1;
      }).length;
      const nameTops = items.map((item) => item.querySelector("figcaption strong")!.getBoundingClientRect().top);
      return { cardsInView, nameTops };
    });
    expect(cardsInView, `Testimonial cards per page at ${width}px`).toBe(width >= 768 ? 2 : 1);
    expect(Math.max(...nameTops) - Math.min(...nameTops), `Reviewer name alignment at ${width}px`).toBeLessThanOrEqual(1);
    if (width === 320) {
      const reviewsFit = await testimonials.locator("figure").evaluateAll((figures) =>
        figures.every((figure) => {
          const review = figure.querySelector("blockquote")!;
          const byline = figure.querySelector("figcaption")!;
          return review.scrollWidth <= review.clientWidth
            && review.getBoundingClientRect().bottom <= byline.getBoundingClientRect().top
            && byline.getBoundingClientRect().bottom <= figure.getBoundingClientRect().bottom;
        }),
      );
      expect(reviewsFit).toBe(true);
    }
    const action = (await more.boundingBox())!;
    expect(action.x + action.width / 2).toBeCloseTo(width / 2, 0);

    const partnerLayout = await partnerTrack.evaluate((track) => {
      const firstRow = track.firstElementChild!;
      const viewport = track.parentElement!.getBoundingClientRect();
      const right = firstRow.getBoundingClientRect().left + viewport.width;
      const slots = Array.from(firstRow.children).filter((item) => item.getBoundingClientRect().right <= right + 1);
      return { left: viewport.left, right: viewport.right, logosAcross: slots.length };
    });
    expect(partnerLayout.left, `Left edge at ${width}px`).toBe(0);
    expect(partnerLayout.right, `Right edge at ${width}px`).toBe(width);
    expect(partnerLayout.logosAcross, `Logo slots at ${width}px`).toBe(logoColumns);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `Page overflow at ${width}px`).toBe(0);
  }
});
