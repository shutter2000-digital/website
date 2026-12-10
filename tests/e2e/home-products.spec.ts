import { expect, test } from "@playwright/test";
import { homeProducts } from "../../src/content/home-content";

test("presents all six product tiles at their original size with full-bleed images", async ({ page }) => {
  await page.goto("/#products");
  const directory = page.getByRole("region", { name: "What we offer", exact: true });
  const cards = directory.getByRole("listitem");
  await expect(cards).toHaveCount(homeProducts.length);

  for (const [width, columns] of [[320, 1], [390, 1], [639, 1], [640, 2], [991, 2], [992, 3], [1440, 3], [1920, 3]]) {
    await page.setViewportSize({ width, height: 900 });
    const tracks = await directory.getByRole("list").evaluate((grid) =>
      getComputedStyle(grid).gridTemplateColumns.split(" ").length,
    );
    expect(tracks).toBe(columns);
    expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);

    const height = Math.min(528, Math.max(384, width * .31));
    for (const card of await cards.all()) {
      expect((await card.boundingBox())!.height).toBeCloseTo(height, 0);
    }
  }

  await page.setViewportSize(test.info().project.use.viewport!);
  for (const [index, { title, category, description, href, image: source }] of homeProducts.entries()) {
    const card = cards.nth(index);
    const link = card.getByRole("link", { name: "Explore product " + title, exact: true });
    const image = card.locator("img");
    const cardTitle = card.getByRole("heading", { name: title, exact: true });
    await expect(cardTitle).toHaveCSS("font-family", /Cormorant Garamond/);
    await expect(cardTitle).toHaveCSS("color", "rgb(255, 255, 255)");
    if (title.includes(" ")) {
      const italic = cardTitle.locator("em");
      await expect(italic).toHaveText(title.split(" ").at(-1)!);
      await expect(italic).toHaveCSS("font-style", "italic");
    }
    await expect(card.getByText(category, { exact: true })).toBeVisible();
    await expect(card.getByText(description, { exact: true })).toBeVisible();
    await expect(link).toHaveAttribute("href", href);
    expect(await link.evaluate((element) => getComputedStyle(element, "::before").backgroundImage)).toMatch(/^linear-gradient/);
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element: HTMLImageElement, expectedSource) =>
      element.complete && element.naturalWidth > 0 && decodeURIComponent(element.currentSrc).includes(expectedSource),
    source)).toBe(true);
    const frame = (await link.boundingBox())!;
    const heading = (await cardTitle.boundingBox())!;
    const action = (await card.getByText("Explore product", { exact: true }).boundingBox())!;
    expect(await image.boundingBox()).toEqual(frame);
    const leftInset = action.x - frame.x;
    expect(action.x).toBeCloseTo(heading.x, 0);
    expect(frame.y + frame.height - action.y - action.height).toBeCloseTo(leftInset, 0);
    expect(action.y).toBeGreaterThan(heading.y + heading.height);
  }

  const firstLink = cards.first().getByRole("link");
  await firstLink.focus();
  await page.keyboard.press("Tab");
  await expect(cards.nth(1).getByRole("link")).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(firstLink).toBeFocused();
  await expect(firstLink).toHaveCSS("outline-style", "solid");
  await expect(firstLink).toHaveCSS("outline-color", "rgb(255, 255, 255)");

  for (const [index, { title, href }] of homeProducts.entries()) {
    const link = directory.getByRole("link", { name: "Explore product " + title, exact: true });
    if (index === 0) await link.press("Enter");
    else await link.click();
    await expect(page).toHaveURL(href);
    await page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Products" }).click();
    await expect(page).toHaveURL("/#products");
    await expect(directory.getByRole("heading", { level: 2 })).toBeInViewport();
  }
});

test("zooms only the product photo on hover and respects reduced motion", async ({ page }) => {
  await page.goto("/#products");
  const card = page.getByRole("link", { name: "Explore product Roller Doors", exact: true });
  const label = card.getByText("Explore product", { exact: true });
  const image = card.locator("img");
  const title = card.getByRole("heading");
  await title.scrollIntoViewIfNeeded();
  const frame = (await card.boundingBox())!;
  const titleFrame = (await title.boundingBox())!;

  await expect(image).toHaveCSS("transform", "none");
  await expect(label).toHaveCSS("border-bottom-width", "1px");

  await title.hover();
  await expect(image).toHaveCSS("transform", "matrix(1.03, 0, 0, 1.03, 0, 0)");
  await expect(label).toHaveCSS("border-bottom-color", "rgb(255, 255, 255)");
  const hoveredCard = (await card.boundingBox())!;
  const hoveredTitle = (await title.boundingBox())!;
  expect(hoveredCard.width).toBeCloseTo(frame.width, 1);
  expect(hoveredCard.height).toBeCloseTo(frame.height, 1);
  expect(hoveredTitle.x - hoveredCard.x).toBeCloseTo(titleFrame.x - frame.x, 1);
  expect(hoveredTitle.y - hoveredCard.y).toBeCloseTo(titleFrame.y - frame.y, 1);

  await page.mouse.move(0, 0);
  await expect(image).toHaveCSS("transform", "none");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(image).toHaveCSS("transition-duration", "0s");
  await title.hover();
  await expect(image).toHaveCSS("transform", "none");
  await expect(label).toHaveCSS("border-bottom-color", "rgb(255, 255, 255)");
});
