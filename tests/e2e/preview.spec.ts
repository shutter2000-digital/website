import { expect, test } from "@playwright/test";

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
  await expect(main.getByRole("heading", { name: /the ultimate roller door experts/i, level: 1 })).toBeVisible();
  expect(await fitsViewport()).toBe(true);

  await footerNavigation.getByRole("link", { name: "Preview guide" }).click();
  await expect(page).toHaveURL(/\/preview$/);
  await expect(main.getByRole("heading", { name: "About this preview", level: 1 })).toBeVisible();
  expect(await fitsViewport()).toBe(true);

  if (await menu.isVisible()) await menu.click();
  await navigation.getByRole("link", { name: "Home", exact: true }).click();
  await expect(main.getByRole("heading", { name: /the ultimate roller door experts/i, level: 1 })).toBeVisible();
});

test("opens the site disclosures and restores focus with Escape", async ({ page }) => {
  await page.goto("/");

  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  const narrow = await menu.isVisible();
  if (narrow) {
    await expect(navigation).toBeHidden();
    await menu.press("Enter");
    await expect(menu).toHaveAttribute("aria-expanded", "true");
  }

  await expect(navigation.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
  const services = navigation.locator("summary").filter({ hasText: /^Services$/ });
  const products = navigation.locator("summary").filter({ hasText: /^Products$/ });
  const smartAccess = navigation.getByText("Easy Access with Smart Mobile App", { exact: true });
  await services.press("Enter");
  await expect(smartAccess).toBeVisible();
  await expect(navigation.getByText("All services", { exact: true })).toHaveCount(0);
  await products.click();
  await expect(smartAccess).toBeHidden();
  await expect(navigation.getByText("Roller Doors", { exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(products).toBeFocused();
  await expect(navigation.getByText("Roller Doors", { exact: true })).toBeHidden();

  if (narrow) {
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(navigation).toBeHidden();
  }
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
