import { expect, test } from "@playwright/test";

const categories = [
  ["roller-doors", "Roller Doors", ["Coloured roller doors", "Wood-finished roller doors", "Polycarbonate doors", "High-speed doors"]],
  ["roller-shutters", "Roller Shutters", ["Steel roller shutters", "Polycarbonate roller shutters"]],
] as const;

test("renders product categories with ordered, responsive option rows", async ({ page }) => {
  for (const [slug, title, optionTitles] of categories) {
    await page.goto(`/products/${slug}`);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(main.getByRole("heading", { level: 3 })).toHaveText(optionTitles);
    await expect(main.getByRole("heading", { name: "Available options" })).toBeVisible();
    await expect(main.getByRole("link", { name: "Contact us", exact: true })).toHaveAttribute("href", "/contact");
    await expect(main.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Products" }))
      .toHaveAttribute("href", "/#products");

    for (const width of [320, 390, 767, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);
      for (const [index, row] of (await main.locator("article").all()).entries()) {
        const copy = (await row.getByRole("heading", { level: 3 }).boundingBox())!;
        const media = (await row.locator("figure").first().boundingBox())!;
        if (width < 768) {
          expect(copy.x).toBeCloseTo(media.x, 0);
          expect(copy.y).toBeLessThan(media.y);
        } else if (index % 2 === 0) {
          expect(copy.x).toBeLessThan(media.x);
        } else {
          expect(media.x).toBeLessThan(copy.x);
        }
      }
    }
  }
});

test("connects the Products menu, homepage cards, breadcrumb, and enquiry path", async ({ page }) => {
  await page.goto("/");

  const main = page.getByRole("main");
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  const productsMenu = navigation.locator("summary").filter({ hasText: /^Products$/ });
  if (await menu.isVisible()) await menu.press("Enter");
  await productsMenu.press("Enter");
  const doors = navigation.getByRole("link", { name: "Roller Doors", exact: true });
  await doors.press("Enter");
  await expect(page).toHaveURL("/products/roller-doors");

  if (await menu.isVisible()) await menu.press("Enter");
  await productsMenu.press("Enter");
  await expect(doors).toHaveAttribute("aria-current", "page");
  await page.keyboard.press("Escape");
  if (await menu.isVisible()) await page.keyboard.press("Escape");

  await main.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Products" }).click();
  await expect(page).toHaveURL("/#products");
  await expect(page.locator("#products")).toBeInViewport();
  await main.getByRole("link", { name: "Read more about Roller Shutter Door", exact: true }).click();
  await expect(page).toHaveURL("/products/roller-shutters");
  await main.getByRole("link", { name: "Contact us", exact: true }).click();
  await expect(page).toHaveURL("/contact");
});

test("returns the existing 404 for an unknown product slug", async ({ page }) => {
  const response = await page.goto("/products/unknown-category");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found", level: 1 })).toBeVisible();
});
