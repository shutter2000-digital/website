import { expect, test } from "@playwright/test";

test("keeps the header pinned and changes it from translucent to white on scroll", async ({ page }) => {
  await page.goto("/");

  const header = page.getByRole("banner");
  const logo = header.getByRole("link", { name: "Shutter 2000 Plus home" });
  const contact = header.getByRole("link", { name: "Contact Us", exact: true });
  const menu = header.getByRole("button", { name: "Menu", exact: true });
  const navigation = header.getByRole("navigation", { name: "Main navigation" });

  const translucentWhite = /(?:color\(srgb 1 1 1 \/ 0\.3\)|rgba\(255, 255, 255, 0\.3\))/;
  await expect(header).toHaveCSS("background-color", translucentWhite);
  await expect(header).toHaveCSS("backdrop-filter", "none");
  expect(await header.evaluate(element => getComputedStyle(element, "::before").backdropFilter)).toBe("none");
  await expect(contact).toHaveCSS("background-color", "rgb(220, 26, 34)");
  await expect(contact).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect(contact).toHaveCSS("font-size", "12.8px");
  await expect(contact).toBeInViewport();
  const initialHeight = (await header.boundingBox())!.height;
  const logoRight = await logo.evaluate((element) => element.getBoundingClientRect().right);
  expect((await contact.boundingBox())!.x).toBeGreaterThan(logoRight);

  await page.evaluate(() => window.scrollTo(0, 800));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(600);
  await expect.poll(() => header.evaluate((element) => element.getBoundingClientRect().top)).toBe(0);
  await expect(header).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(header).toHaveCSS("background-color", translucentWhite);

  if (await menu.isVisible()) {
    await expect(menu).toHaveCSS("font-size", "12.8px");
    await menu.press("Enter");
    await expect(navigation).toBeVisible();
    await expect(menu).toHaveCSS("text-decoration-color", "rgb(36, 36, 36)");
    await expect(header).toHaveCSS("background-color", "rgb(255, 255, 255)");
    expect((await header.boundingBox())!.height).toBe(initialHeight);
    await menu.press("Escape");
    await expect(navigation).toBeHidden();
    await expect(menu).toBeFocused();
  }

  await contact.hover();
  await expect(contact).toHaveCSS("text-decoration-color", "rgb(255, 255, 255)");
  await contact.press("Enter");
  await expect(page).toHaveURL("/contact");
  await expect(contact).toHaveAttribute("aria-current", "page");
  await page.mouse.move(0, 0);
  await expect(contact).toHaveCSS("text-decoration-color", "rgb(255, 255, 255)");
});

test("navigates between the preview pages without horizontal overflow", async ({ page }) => {
  await page.goto("/");

  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  const footerNavigation = page.getByRole("navigation", { name: "Footer navigation" });
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  const main = page.getByRole("main");
  const fitsViewport = () => page.evaluate(() => {
    const { clientWidth, scrollWidth } = document.documentElement;
    return scrollWidth <= clientWidth;
  });

  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expect(main.getByRole("heading", { name: "The ultimate roller door experts.", level: 1 })).toBeVisible();
  expect(await fitsViewport()).toBe(true);

  await footerNavigation.getByRole("link", { name: "Preview guide" }).click();
  await expect(page).toHaveURL(/\/preview$/);
  await expect(main.getByRole("heading", { name: "About this preview", level: 1 })).toBeVisible();
  expect(await fitsViewport()).toBe(true);

  if (await menu.isVisible()) await menu.click();
  await navigation.getByRole("link", { name: "Home", exact: true }).click();
  await expect(main.getByRole("heading", { name: "The ultimate roller door experts.", level: 1 })).toBeVisible();
});

test("opens the site disclosures and restores focus with Escape", async ({ page }) => {
  await page.goto("/");

  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  const narrow = await menu.isVisible();
  const white = "rgb(255, 255, 255)";
  const transparent = "rgba(0, 0, 0, 0)";
  const normalText = "rgb(36, 36, 36)";
  const panelHover = "rgb(99, 9, 15)";
  const rowHighlight = "rgb(252, 236, 237)";
  const topLevelHover = narrow ? panelHover : "rgb(185, 20, 27)";
  if (narrow) {
    await expect(navigation).toBeHidden();
    await menu.press("Enter");
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await expect(navigation).toHaveCSS("background-color", white);
    await expect(navigation).toHaveCSS("backdrop-filter", "none");
  }

  const home = navigation.getByRole("link", { name: "Home" });
  await expect(home).toHaveAttribute("aria-current", "page");
  await expect(home).toHaveCSS("text-decoration-color", normalText);
  const about = navigation.getByRole("link", { name: "About Us", exact: true });
  await expect(about).toHaveCSS("text-decoration-color", transparent);
  await about.hover();
  await expect(about).toHaveCSS("text-decoration-color", topLevelHover);
  await expect(about).toHaveCSS("color", topLevelHover);
  await expect(about).toHaveCSS("background-color", transparent);
  const services = navigation.locator("summary").filter({ hasText: /^Services$/ });
  const products = navigation.locator("summary").filter({ hasText: /^Products$/ });
  const smartAccess = navigation.getByRole("link", { name: "Easy Access with Smart Mobile App", exact: true });
  const rollerDoors = navigation.getByRole("link", { name: "Roller Doors", exact: true });

  if (!narrow) {
    await expect(navigation).toHaveCSS("background-color", transparent);
    await services.hover();
    await expect(smartAccess).toBeVisible();
    expect(await smartAccess.evaluate((link) => link.closest("ul")!.getBoundingClientRect().left)).toBe((await services.boundingBox())!.x);
    await smartAccess.hover();
    await expect(smartAccess).toHaveCSS("color", panelHover);
    await expect(smartAccess).toHaveCSS("background-color", rowHighlight);
    await expect(smartAccess).toHaveCSS("text-decoration-line", "none");
    await products.hover();
    await expect(smartAccess).toBeHidden();
    await expect(rollerDoors).toBeVisible();
    expect(await rollerDoors.evaluate((link) => link.closest("ul")!.getBoundingClientRect().left)).toBe((await products.boundingBox())!.x);
    await home.hover();
    await expect(rollerDoors).toBeHidden();
  }

  await services.press("Enter");
  await expect(smartAccess).toBeVisible();
  await expect(home).toHaveCSS("font-size", "12.8px");
  await expect(services).toHaveCSS("font-size", "12.8px");
  await expect(services).toHaveCSS("background-color", transparent);
  await expect(services).toHaveCSS("text-decoration-color", normalText);
  await expect(services).toHaveCSS("text-decoration-thickness", "1px");
  await expect(products).toHaveCSS("font-size", "12.8px");
  await expect(smartAccess).toHaveCSS("font-size", "14px");
  const servicesPanel = services.locator("..").getByRole("list");
  await expect(servicesPanel).toHaveCSS("background-color", narrow ? transparent : white);
  await expect(servicesPanel).toHaveCSS("backdrop-filter", "none");
  await expect(servicesPanel).toHaveCSS("box-shadow", "none");
  await expect(servicesPanel).toHaveCSS("border-top-color", "rgb(176, 176, 176)");
  await page.keyboard.press("Tab");
  await expect(smartAccess).toBeFocused();
  await expect(smartAccess).toHaveCSS("outline-style", "solid");
  await expect(smartAccess).toHaveCSS("color", normalText);
  await expect(smartAccess).toHaveCSS("background-color", rowHighlight);
  await expect(smartAccess).toHaveCSS("text-decoration-line", "none");
  await expect(navigation.getByText("All services", { exact: true })).toHaveCount(0);
  await products.click();
  await expect(smartAccess).toBeHidden();
  await expect(rollerDoors).toBeVisible();
  const productsPanel = products.locator("..").getByRole("list");
  await expect(productsPanel).toHaveCSS("background-color", narrow ? transparent : white);
  await expect(productsPanel).toHaveCSS("backdrop-filter", "none");
  await products.hover();
  await expect(products).toHaveCSS("text-decoration-color", topLevelHover);
  await page.mouse.move(0, 0);
  await expect(products).toHaveCSS("text-decoration-color", normalText);
  await page.keyboard.press("Escape");
  await expect(products).toBeFocused();
  await expect(rollerDoors).toBeHidden();

  if (narrow) {
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(navigation).toBeHidden();
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/products/roller-doors");
  await page.mouse.move(0, 0);
  if (narrow) await menu.press("Enter");
  await products.press("Enter");
  await expect(products).toHaveCSS("transition-duration", "0s");
  await expect(rollerDoors).toHaveAttribute("aria-current", "page");
  await expect(rollerDoors).toHaveCSS("color", normalText);
  await expect(rollerDoors).toHaveCSS("background-color", transparent);
  await expect(rollerDoors).toHaveCSS("text-decoration-line", "underline");
  await expect(rollerDoors).toHaveCSS("transition-duration", "0s");
  await rollerDoors.hover();
  await expect(rollerDoors).toHaveCSS("color", panelHover);
  await expect(rollerDoors).toHaveCSS("background-color", rowHighlight);
  await expect(rollerDoors).toHaveCSS("text-decoration-line", "underline");
});

test("fits the company logo beside the header controls and returns home", async ({ page }) => {
  await page.goto("/products/gates");

  const header = page.getByRole("banner");
  const homeLink = header.getByRole("link", { name: "Shutter 2000 Plus home" });
  const brand = homeLink.getByRole("img", { name: "Shutter 2000 Plus" });
  const menu = header.getByRole("button", { name: "Menu", exact: true });
  const navigation = header.getByRole("navigation", { name: "Main navigation" });

  await expect(header.getByText("Website development preview")).toBeVisible();
  await expect(brand).toHaveCSS("filter", "none");
  await brand.evaluate((image: HTMLImageElement) => image.decode());

  for (const width of [320, 390, 767, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(brand).toBeInViewport();
    const label = (await brand.boundingBox())!;
    const controls = (await (width < 768 ? menu : navigation).boundingBox())!;
    expect(label.width / label.height).toBeCloseTo(300 / 68, 2);
    expect(label.x + label.width).toBeLessThanOrEqual(controls.x);
    expect(controls.x + controls.width).toBeLessThanOrEqual(width);
    expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);
  }

  await homeLink.press("Enter");
  await expect(page).toHaveURL("/");
  await page.goto("/products/gates");
  await homeLink.click();
  await expect(page).toHaveURL("/");
});

test("keeps desktop dropdown links reachable in a short landscape viewport", async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 280 });
  await page.goto("/");
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  await navigation.locator("summary").filter({ hasText: /^Products$/ }).press("Enter");
  const lastLink = navigation.getByRole("link", { name: "Door Accessories", exact: true });
  await lastLink.focus();
  await expect(lastLink).toBeFocused();
  await expect(lastLink).toBeInViewport({ ratio: .98 });
  await lastLink.press("Enter");
  await expect(page).toHaveURL("/products/door-accessories");
});

test("groups footer links and details in the catalogue, company, and contact columns", async ({ page }) => {
  await page.goto("/contact");

  const footer = page.getByRole("contentinfo");
  const logo = footer.getByRole("link", { name: "Shutter 2000 Plus home" });
  const brand = logo.getByRole("img", { name: "Shutter 2000 Plus" });
  const credits = footer.getByRole("navigation", { name: "Footer navigation" });
  const company = footer.getByRole("navigation", { name: "Company", exact: true });
  const about = company.getByRole("link", { name: "About Us" });
  const contact = footer.getByRole("region", { name: "Contact", exact: true });

  await expect(footer).toHaveCSS("background-color", "rgb(8, 7, 23)");
  await expect(footer).toHaveCSS("color", "rgb(185, 175, 184)");
  await expect(footer).toHaveCSS("font-family", /^Inter,/);
  await expect(footer).toHaveCSS("font-weight", "300");
  await expect(footer).toHaveCSS("font-size", (page.viewportSize()?.width ?? 0) <= 560 ? "14px" : "12px");
  await expect(credits).toHaveCSS("font-family", /Space Mono/);
  await expect(logo).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await brand.scrollIntoViewIfNeeded();
  await brand.evaluate((image: HTMLImageElement) => image.decode());
  await expect(brand).toHaveCSS("height", "36px");
  await expect(brand).toHaveCSS("filter", "brightness(0) invert(1)");
  await expect(about).toBeVisible();
  await expect(company.getByRole("link", { name: "Contact Us" })).toBeVisible();
  await expect(footer.getByRole("link", { name: "Preview guide" })).toBeVisible();
  await expect(footer.getByRole("navigation", { name: "Products & Services" }).getByRole("link")).toHaveCount(9);
  await expect(footer.getByText(/Part of Shanthi Plastic/)).toBeVisible();
  await expect(footer.getByText(/© 2026 Shutter 2000 Plus \(Pvt\) Ltd/)).toBeVisible();
  await expect(footer.getByRole("link", { name: "Facebook" })).toHaveAttribute("href", "https://facebook.com/shutter2000plus");
  await expect(footer.getByRole("link", { name: "Instagram" })).toHaveAttribute("href", "https://www.instagram.com/shutter2000plus/");
  await expect(contact.locator("address")).toContainText("No. 12, Kawdana Broadway");
  await expect(contact.locator('a[href^="tel:"]')).toHaveCount(4);
  await expect(contact.getByRole("link", { name: "+94 11 271 6572" })).toHaveAttribute("href", "tel:+94112716572");
  await expect(contact.getByRole("link", { name: "customercare@shutter2000plus.com" }))
    .toHaveAttribute("href", "mailto:customercare@shutter2000plus.com");
  await expect(contact.getByText("Hotline +94 777 344 774")).toBeVisible();
  await expect(contact.getByRole("link", { name: /777 344 774/ })).toHaveCount(0);

  for (const [width, columns] of [[320, 1], [560, 1], [561, 2], [1024, 2], [1025, 4], [1440, 4]]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await footer.locator(".s2f-columns").evaluate((grid) => getComputedStyle(grid).gridTemplateColumns.split(" ").length)).toBe(columns);
    expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);
  }

  const underline = () => about.evaluate((link) => {
    const style = getComputedStyle(link, "::after");
    return { width: Number.parseFloat(style.inlineSize), color: style.backgroundColor };
  });
  expect(await underline()).toEqual({ width: 0, color: "rgb(127, 72, 155)" });
  await about.hover();
  await expect.poll(async () => (await underline()).width).toBeGreaterThan(0);
  await expect(about).toHaveCSS("translate", "none");
  await expect(about).toHaveCSS("text-decoration-line", "none");
  await expect(about).toHaveCSS("color", "rgb(232, 221, 209)");
  await page.mouse.move(0, 0);
  const projects = company.getByRole("link", { name: "Projects" });
  await projects.focus();
  await page.keyboard.press("Shift+Tab");
  await expect(about).toBeFocused();
  await expect(about).toHaveCSS("outline-style", "solid");
  await expect.poll(async () => (await underline()).width).toBeGreaterThan(0);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.keyboard.press("Tab");
  await expect(projects).toBeFocused();
  expect((await underline()).width).toBe(0);
  await page.keyboard.press("Shift+Tab");
  await expect(about).toBeFocused();
  expect((await underline()).width).toBeGreaterThan(0);
  expect(await about.evaluate((link) => getComputedStyle(link, "::after").transitionDuration)).toBe("0s");

  await about.click();
  await expect(page).toHaveURL("/about");
  await logo.click();
  await expect(page).toHaveURL("/");
});

test("focuses the skip link first and moves keyboard focus to the main content", async ({ page }) => {
  await page.goto("/");

  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();

  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
  await expect(page.getByRole("main")).toBeFocused();
});

test("serves preview indexing directives without a canonical URL or sitemap", async ({ page, request }) => {
  for (const path of ["/", "/preview", "/about", "/projects", "/contact", "/services/door-branding", "/products/gates"]) {
    await page.goto(path);
    const robots = page.locator('meta[name="robots"]');
    await expect(robots).toHaveAttribute("content", /\bnoindex\b/);
    await expect(robots).toHaveAttribute("content", /\bnofollow\b/);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  }

  const robots = await request.get("/robots.txt");
  await expect(robots).toBeOK();
  const directives = await robots.text();
  expect(directives).toMatch(/^Disallow: \/$/m);
  expect(directives).not.toMatch(/^Sitemap:/mi);

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(404);
});

test("returns a 404 page with a working link back to the preview", async ({ page }) => {
  const response = await page.goto("/missing-preview-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found", level: 1 })).toBeVisible();

  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page.getByRole("heading", { name: /the ultimate roller door experts/i, level: 1 })).toBeVisible();
});

test("keeps the design-system showcase out of the production preview", async ({ page }) => {
  const response = await page.goto("/design-system");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Website design system" })).toHaveCount(0);

  for (const path of ["/", "/preview"]) {
    await page.goto(path);
    await expect(page.locator('a[href="/design-system"]')).toHaveCount(0);
  }
});
