import { expect, test } from "@playwright/test";
import { homeProducts } from "../../src/content/home-content";

test("presents all six product cards with full-bleed images and working links", async ({ page }) => {
  await page.goto("/#products");
  const directory = page.getByRole("region", { name: "What we offer", exact: true });
  const cards = directory.getByRole("listitem");
  await expect(cards).toHaveCount(homeProducts.length);

  for (const [width, columns] of [[320, 1], [640, 2], [991, 2], [992, 3], [1440, 3]]) {
    await page.setViewportSize({ width, height: 900 });
    const tracks = await directory.getByRole("list").evaluate((grid) =>
      getComputedStyle(grid).gridTemplateColumns.split(" ").length,
    );
    expect(tracks).toBe(columns);
    expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);
    const shutterTitle = directory.getByRole("heading", { name: "Roller Shutter Door", exact: true });
    expect(await shutterTitle.evaluate((heading) => {
      const text = document.createRange();
      text.selectNodeContents(heading);
      return text.getClientRects().length;
    })).toBe(1);
  }

  for (const [index, { id, title, category, description, href, image: source }] of homeProducts.entries()) {
    const card = cards.nth(index);
    const link = card.getByRole("link", { name: "Explore product " + title, exact: true });
    const image = card.locator("img");
    const cardTitle = card.getByRole("heading", { name: title, exact: true });
    await expect(cardTitle).toBeVisible();
    await expect(cardTitle).toHaveCSS("text-align", "start");
    await expect(card.getByText(category, { exact: true })).toBeVisible();
    await expect(card.getByText(description, { exact: true })).toBeVisible();
    await expect(link).toHaveAttribute("href", href);
    expect(await link.evaluate((element) => getComputedStyle(element, "::before").backdropFilter))
      .toBe(id === "retractable-gates" ? "blur(3px)" : "none");
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element: HTMLImageElement, expectedSource) =>
      element.complete && element.naturalWidth > 0 && decodeURIComponent(element.currentSrc).includes(expectedSource),
    source)).toBe(true);
    const frame = (await link.boundingBox())!;
    const heading = (await cardTitle.boundingBox())!;
    const actionLabel = card.getByText("Explore product", { exact: true });
    const action = (await actionLabel.locator("..").boundingBox())!;
    const label = (await actionLabel.boundingBox())!;
    expect(await image.boundingBox()).toEqual(frame);
    expect(heading.y).toBeGreaterThan(frame.y + frame.height / 3);
    const rightInset = frame.x + frame.width - action.x - action.width;
    expect(rightInset).toBeCloseTo(20, 0);
    expect(frame.y + frame.height - action.y - action.height).toBeCloseTo(rightInset, 0);
    expect(label.y + label.height / 2).toBeCloseTo(action.y + action.height / 2, 0);
    expect(action.y).toBeGreaterThan(heading.y + heading.height);
  }

  await page.setViewportSize(test.info().project.use.viewport!);
  const firstLink = cards.first().getByRole("link");
  await firstLink.focus();
  await page.keyboard.press("Tab");
  await expect(cards.nth(1).getByRole("link")).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(firstLink).toBeFocused();
  await expect(firstLink).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(homeProducts[0].href);
  await page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Products" }).click();
  await expect(page).toHaveURL("/#products");
  await expect(directory.getByRole("heading", { level: 2 })).toBeInViewport();
});

test("highlights the hovered product card and underlines its action", async ({ page }) => {
  await page.goto("/#products");
  const card = page.getByRole("link", { name: "Explore product Roller Doors", exact: true });
  const label = card.getByText("Explore product", { exact: true });
  const image = card.locator("img");
  const underlineWidth = () => label.evaluate((element) => parseFloat(getComputedStyle(element, "::after").width));
  const labelWidth = await label.evaluate((element) => element.getBoundingClientRect().width);
  const frameOpacity = () => card.evaluate((element) => getComputedStyle(element, "::after").opacity);

  await expect(image).toHaveCSS("filter", "none");
  await expect.poll(frameOpacity).toBe("0");
  await expect.poll(underlineWidth).toBe(0);

  const title = card.getByRole("heading");
  await title.hover();
  await expect(image).toHaveCSS("filter", "brightness(1.12)");
  await expect.poll(frameOpacity).toBe("1");
  expect(await card.evaluate((element) => getComputedStyle(element, "::after").borderTopWidth)).toBe("1px");
  await expect.poll(underlineWidth).toBeCloseTo(labelWidth, 0);

  await label.hover();
  await expect.poll(underlineWidth).toBeCloseTo(labelWidth, 0);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(image).toHaveCSS("transition-duration", "0s");
  expect(await card.evaluate((element) => getComputedStyle(element, "::after").transitionDuration)).toBe("0s");
  expect(await label.evaluate((element) => getComputedStyle(element, "::after").transitionDuration)).toBe("0s");
  await title.hover();
  expect(await underlineWidth()).toBeCloseTo(labelWidth, 0);
  await page.mouse.move(0, 0);
  await expect(image).toHaveCSS("filter", "none");
  await expect.poll(frameOpacity).toBe("0");
  expect(await underlineWidth()).toBe(0);
});
