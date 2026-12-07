import { expect, test } from "@playwright/test";

test("shows the full-bleed hero placeholder and keeps its actions keyboard accessible", async ({ page }) => {
  await page.goto("/");

  const hero = page.getByRole("region", { name: "The ultimate roller door experts." });
  const image = hero.getByRole("img", { name: "Hero photograph pending approval" });
  const quote = hero.getByRole("link", { name: "Get a Quote", exact: true });
  const projects = hero.getByRole("link", { name: "Our Projects", exact: true });

  await expect(hero.getByRole("paragraph")).toHaveText([
    "Shutter 2000 Plus",
    "Explore roller doors, roller shutters, gates, and door accessories for homes and businesses.",
  ]);
  await expect(image).toHaveAttribute("data-placeholder", "true");
  await expect(quote).toHaveCSS("background-color", "rgb(220, 26, 34)");
  await expect(quote).toHaveCSS("color", "rgb(255, 255, 255)");

  const viewportWidth = page.viewportSize()!.width;
  const section = (await hero.boundingBox())!;
  const photo = (await image.boundingBox())!;
  expect(section.x).toBe(0);
  expect(section.width).toBe(viewportWidth);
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

test("scrolls the featured projects by one card and disables controls at the ends", async ({ page }) => {
  await page.goto("/");

  const gallery = page.getByRole("group", { name: "Featured projects gallery", exact: true });
  const previous = gallery.getByRole("button", { name: /^Previous item/ });
  const next = gallery.getByRole("button", { name: /^Next item/ });
  const previousIcon = previous.locator("svg.lucide-chevron-left");
  await expect(previousIcon).toBeVisible();
  await expect(next.locator("svg.lucide-chevron-right")).toBeVisible();
  const position = gallery.getByRole("status");
  await expect(previous).toBeDisabled();
  await expect(position).toHaveText("1 / 6");

  await next.press("Enter");
  await expect(position).toHaveText("2 / 6");
  await expect(previous).toBeEnabled();
  await previousIcon.click();
  await expect(position).toHaveText("1 / 6");
  await expect(previous).toBeDisabled();

  const lastFirstVisible = (page.viewportSize()?.width ?? 0) >= 992 ? 3 : 6;
  for (let index = 2; index <= lastFirstVisible; index++) {
    await next.click();
    await expect(position).toHaveText(`${index} / 6`);
  }
  await expect(next).toBeDisabled();
});

test("updates the testimonial and partner gallery controls when the tracks scroll", async ({ page }) => {
  await page.goto("/");

  for (const [label, size] of [["Testimonial gallery", 6], ["Partner logo gallery", 22]] as const) {
    const gallery = page.getByRole("group", { name: label, exact: true });
    const items = gallery.getByRole("list", { name: `${label} items` });
    const previous = gallery.getByRole("button", { name: /^Previous item/ });
    const next = gallery.getByRole("button", { name: /^Next item/ });
    const position = gallery.getByRole("status");

    await expect(position).toHaveText(`1 / ${size}`);
    await next.click();
    await expect(position).toHaveText(`2 / ${size}`);
    await items.evaluate((track) => { track.scrollLeft = track.scrollWidth; });
    await expect(next).toBeDisabled();
    await expect(previous).toBeEnabled();
    await items.evaluate((track) => { track.scrollLeft = 0; });
    await expect(position).toHaveText(`1 / ${size}`);
    await expect(previous).toBeDisabled();
  }
});

test("matches the responsive wireframe gallery widths without page overflow", async ({ page }) => {
  await page.goto("/");

  const tracks = page.getByRole("list", { name: /gallery items$/ });
  for (const [width, columns] of [
    [320, [1, 1, 2]],
    [390, [1, 1, 2]],
    [576, [2, 1, 3]],
    [767, [2, 1, 3]],
    [768, [3, 1, 4]],
    [992, [4, 3, 5]],
    [1440, [4, 3, 5]],
  ] as const) {
    await page.setViewportSize({ width, height: 900 });
    const visibleItems = await tracks.evaluateAll((lists) => lists.map((list) => {
      const right = list.getBoundingClientRect().right;
      return Array.from(list.children).filter((item) => item.getBoundingClientRect().right <= right + 1).length;
    }));
    expect(visibleItems, `Gallery columns at ${width}px`).toEqual([...columns]);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `Page overflow at ${width}px`).toBe(0);
  }
});
