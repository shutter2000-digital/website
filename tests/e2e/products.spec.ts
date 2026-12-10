import { expect, test } from "@playwright/test";
import { expectPhotoHeading } from "./expect-photo-heading";

const categories = [
  ["roller-doors", "Roller Doors", ["Coloured roller doors", "Wood-finished roller doors", "Polycarbonate doors", "High-speed doors"]],
  ["roller-shutters", "Roller Shutters", ["Steel roller shutters", "Polycarbonate roller shutters"]],
  ["gates", "Gates", ["Wicket gates", "Barrier gates", "Swing gates", "Sliding gates"]],
  ["fire-resistant-shutters", "Fire Resistance Roller Shutters", ["Fire-resistant shutters"]],
  ["retractable-gates", "Retractable Gates", ["Retractable security gates"]],
  ["door-accessories", "Door Accessories", ["Locks and latches", "Operating hardware", "Springs and fittings"]],
] as const;

test("renders product options in alternating rows with cover photos", async ({ page }) => {
  for (const [slug, title, optionTitles] of categories) {
    await page.goto(`/products/${slug}`);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(title);
    const headingPhoto = slug === "door-accessories" ? "door-accessories-hardware" : slug;
    await expectPhotoHeading(main.getByRole("region", { name: title, exact: true }), headingPhoto);
    await expect(main.getByRole("heading", { level: 3 })).toHaveText(optionTitles);
    const optionPhotos = main.locator('article [data-placeholder="false"] img');
    expect(await optionPhotos.count()).toBeGreaterThanOrEqual(optionTitles.length);
    await expect(main.locator('article [data-placeholder="true"]')).toHaveCount(0);
    await expect(main.locator("article figcaption")).toHaveCount(0);
    await expect(main.locator("article svg.lucide-zoom-in").first()).toBeVisible();
    await optionPhotos.first().scrollIntoViewIfNeeded();
    await expect.poll(() => optionPhotos.first().evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
    await expect(main.getByRole("heading", { name: optionTitles.length > 1 ? "Available options" : "Product details" })).toBeVisible();
    await expect(main.getByRole("region").last().getByRole("link")).toHaveAttribute("href", "/contact");
    await expect(main.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Products" }))
      .toHaveAttribute("href", "/#products");

    for (const width of [320, 390, 767, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);
      const cards = await main.locator("article").all();
      for (const [index, card] of cards.entries()) {
        const copy = (await card.getByRole("heading", { level: 3 }).boundingBox())!;
        const media = (await card.locator("figure").first().boundingBox())!;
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
  await expect(productsMenu.locator("..").getByRole("link")).toHaveText(categories.map(([, title]) => title));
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
  await main.getByRole("link", { name: "Explore product Roller Shutter Door", exact: true }).click();
  await expect(page).toHaveURL("/products/roller-shutters");
  await main.getByRole("link", { name: "Get a shutter quote", exact: true }).click();
  await expect(page).toHaveURL("/contact");
});

test("returns the existing 404 for an unknown product slug", async ({ page }) => {
  const response = await page.goto("/products/unknown-category");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found", level: 1 })).toBeVisible();
  await page.getByRole("link", { name: "View projects", exact: true }).click();
  await expect(page).toHaveURL("/projects");
});

test("jumps to a product option below the sticky header", async ({ page }) => {
  await page.goto("/products/roller-doors");
  const options = page.getByRole("navigation", { name: "Product options" });
  await options.getByRole("link", { name: "High-speed doors" }).press("Enter");
  await expect(page).toHaveURL("/products/roller-doors#option-3");
  const heading = page.getByRole("heading", { name: "High-speed doors" });
  await expect(heading).toBeInViewport();
  expect((await heading.boundingBox())!.y).toBeGreaterThan((await page.getByRole("banner").boundingBox())!.height);
});

test("shows only a cover inline and keeps the active dialog thumbnail in view", async ({ page }) => {
  await page.goto("/products/gates");
  await expect(page.getByRole("group", { name: "Wicket gates photos" })).toHaveCount(0);
  const opener = page.getByRole("button", { name: /^Enlarge photo 1 of 24/ });
  await opener.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Wicket gates photos" });
  await expect(dialog.getByRole("status")).toHaveText("1 / 24");
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByRole("status")).toHaveText("24 / 24");
  const last = dialog.getByRole("button", { name: /^Image 24:/ });
  await expect(last).toHaveAttribute("aria-current", "true");
  expect(await last.evaluate((element) => {
    const thumbnail = element.getBoundingClientRect();
    const strip = element.parentElement!.getBoundingClientRect();
    return thumbnail.left >= strip.left && thumbnail.right <= strip.right;
  })).toBe(true);
  await last.click();
  await page.keyboard.press("ArrowRight");
  const first = dialog.getByRole("button", { name: /^Image 1:/ });
  await expect(first).toBeFocused();
  await expect(first).toHaveAttribute("aria-current", "true");
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();

  const barrier = page.getByRole("button", { name: /^Enlarge photo 1 of 1.*Vehicle barrier gate/ });
  await barrier.click();
  const single = page.getByRole("dialog", { name: "Barrier gates photos" });
  await expect(single.getByRole("status")).toHaveText("1 / 1");
  await expect(single.getByRole("button", { name: /^(Next|Previous) image$/ })).toHaveCount(0);
  await single.getByRole("button", { name: "Close" }).click();
  await expect(barrier).toBeFocused();
});

test("opens the product gallery and changes photos by touch", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, hasTouch: true, viewport: { width: 390, height: 844 } });
  try {
    await page.goto("/products/fire-resistant-shutters");
    const opener = page.getByRole("button", { name: /Shutter installation in progress/ });
    await opener.tap();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("status")).toHaveText("1 / 2");
    await dialog.getByRole("button", { name: "Next image" }).tap();
    await expect(dialog.getByRole("status")).toHaveText("2 / 2");
    await dialog.getByRole("button", { name: "Close" }).tap();
    await expect(opener).toBeFocused();
  } finally {
    await page.close();
  }
});

test("keeps the gallery thumbnails and controls visible in phone landscape", async ({ page }) => {
  await page.setViewportSize({ width: 568, height: 320 });
  await page.goto("/products/gates");
  const opener = page.getByRole("button", { name: /^Enlarge photo 1 of 24/ });
  await opener.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("group", { name: "Choose an image" })).toBeInViewport({ ratio: 1 });
  await expect(dialog.getByRole("button", { name: "Close" })).toBeInViewport({ ratio: 1 });
  await dialog.getByRole("button", { name: "Next image" }).click();
  await expect(dialog.getByRole("status")).toHaveText("2 / 24");
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
});
