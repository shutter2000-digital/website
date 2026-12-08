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

test("renders product categories with ordered, responsive option rows", async ({ page }) => {
  for (const [slug, title, optionTitles] of categories) {
    await page.goto(`/products/${slug}`);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(title);
    const headingPhoto = slug === "door-accessories" ? "door-accessories-hardware" : slug;
    const expectedHeadingSource = slug === "fire-resistant-shutters"
      ? "/images/site-integration/headings/fire-resistant-shutters.jpg"
      : undefined;
    await expectPhotoHeading(main.getByRole("region", { name: title, exact: true }), headingPhoto, expectedHeadingSource);
    await expect(main.getByRole("heading", { level: 3 })).toHaveText(optionTitles);
    await expect(main.getByRole("heading", { name: optionTitles.length > 1 ? "Available options" : "Product details" })).toBeVisible();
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
  await main.getByRole("link", { name: "Contact us", exact: true }).click();
  await expect(page).toHaveURL("/contact");
});

test("returns the existing 404 for an unknown product slug", async ({ page }) => {
  const response = await page.goto("/products/unknown-category");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found", level: 1 })).toBeVisible();
});

test("keeps the active thumbnail in view and preserves the inline position in a long gallery", async ({ page }) => {
  await page.goto("/products/gates");
  const gallery = page.getByRole("group", { name: "Wicket gates photos" });
  await expect(gallery.getByRole("status")).toHaveText("1 / 24");
  await gallery.getByRole("button", { name: /^Next item/ }).press("Enter");
  await expect(gallery.getByRole("status")).toHaveText("2 / 24");
  const opener = gallery.getByRole("button", { name: /^Enlarge photo 2 of 24/ });
  await opener.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Wicket gates photos" });
  await expect(dialog.getByRole("status")).toHaveText("2 / 24");
  await page.keyboard.press("ArrowLeft");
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
  await expect(gallery.getByRole("status")).toHaveText("2 / 24");

  const barrier = page.getByRole("button", { name: /^Enlarge photo 1 of 1.*Vehicle barrier gate/ });
  await barrier.click();
  const single = page.getByRole("dialog", { name: "Barrier gates photos" });
  await expect(single.getByRole("status")).toHaveText("1 / 1");
  await expect(single.getByRole("button", { name: /^(Next|Previous) image$/ })).toHaveCount(0);
  await single.getByRole("button", { name: "Close" }).click();
  await expect(barrier).toBeFocused();
});

test("changes product photos with a native touch swipe", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, hasTouch: true, viewport: { width: 390, height: 844 } });
  try {
    await page.goto("/products/fire-resistant-shutters");
    const gallery = page.getByRole("group", { name: "Fire-resistant shutters photos" });
    const track = gallery.getByRole("list");
    await track.scrollIntoViewIfNeeded();
    const bounds = (await track.boundingBox())!;
    const session = await page.context().newCDPSession(page);
    const x = Math.round(bounds.x + bounds.width * .9);
    const y = Math.round(bounds.y + bounds.height / 2);
    const distance = Math.round(bounds.width * .85);
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let step = 1; step <= 12; step++) {
      await session.send("Input.dispatchTouchEvent", {
        type: "touchMove", touchPoints: [{ x: x - distance * step / 12, y }],
      });
      await page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => done())));
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await expect(gallery.getByRole("status")).toHaveText("2 / 2");
    const opener = gallery.getByRole("button", { name: /Installed fire-resistant shutter/ });
    await opener.tap();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("status")).toHaveText("2 / 2");
    await dialog.getByRole("button", { name: "Close" }).tap();
    await expect(opener).toBeFocused();
  } finally {
    await page.close();
  }
});
