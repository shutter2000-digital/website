import { expect, test } from "@playwright/test";

test("navigates between the preview pages without horizontal overflow", async ({ page }) => {
  await page.goto("/");

  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  const main = page.getByRole("main");
  const fitsViewport = () => page.evaluate(() => {
    const { clientWidth, scrollWidth } = document.documentElement;
    return scrollWidth <= clientWidth;
  });

  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expect(main.getByRole("heading", { name: "Website development preview", level: 1 })).toBeVisible();
  expect(await fitsViewport()).toBe(true);

  await navigation.getByRole("link", { name: "Preview guide" }).click();
  await expect(page).toHaveURL(/\/preview$/);
  await expect(main.getByRole("heading", { name: "About this preview", level: 1 })).toBeVisible();
  expect(await fitsViewport()).toBe(true);

  await navigation.getByRole("link", { name: "Home", exact: true }).click();
  await expect(main.getByRole("heading", { name: "Website development preview", level: 1 })).toBeVisible();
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
  for (const path of ["/", "/preview"]) {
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
  await expect(page.getByRole("heading", { name: "Website development preview", level: 1 })).toBeVisible();
});
