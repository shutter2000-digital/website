import { expect, test } from "@playwright/test";

test("filters the responsive portfolio and uses accessible photo galleries", async ({ page }) => {
  await page.goto("/projects");
  const grid = page.locator("#project-grid");
  const filters = page.getByRole("group", { name: "Filter projects" });
  await expect(grid.getByRole("listitem")).toHaveCount(6);

  for (const width of [320, 390, 767, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);
    expect(await grid.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length))
      .toBe(width < 768 ? 1 : 2);
    expect(await grid.locator("li:nth-child(2) [data-placeholder]").evaluate((element) => getComputedStyle(element).aspectRatio))
      .toBe(width < 768 ? "4 / 3" : "1 / 1");
  }

  await filters.getByRole("button", { name: "Residential" }).click();
  await expect(filters.getByRole("button", { name: "Residential" })).toHaveAttribute("aria-pressed", "true");
  await expect(grid.getByRole("listitem")).toHaveCount(1);
  const single = grid.getByRole("button", { name: /Residential roller door/ });
  await single.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveAccessibleName("Residential roller door");
  await expect(dialog.getByRole("status")).toHaveText("1 / 1");
  await expect(dialog.getByRole("button", { name: "Next image" })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(single).toBeFocused();

  await filters.getByRole("button", { name: "Repairs" }).click();
  await expect(grid.getByRole("listitem")).toHaveCount(1);
  await expect(grid.getByRole("button", { name: /Shutter repair example/ })).toBeVisible();
  await filters.getByRole("button", { name: "Commercial" }).click();
  await expect(grid.getByRole("listitem")).toHaveCount(4);
  const project = grid.getByRole("button", { name: /Commercial installation example 1/ });
  await project.click();
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
  await dialog.getByRole("button", { name: "Previous image" }).click();
  await expect(dialog.getByRole("status")).toHaveText("2 / 2");
  await dialog.getByRole("button", { name: /^Image 1:/ }).click();
  await expect(dialog.getByRole("status")).toHaveText("1 / 2");
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("status")).toHaveText("2 / 2");
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(project).toBeFocused();
});

test("opens project and category hashes from the homepage and direct visits", async ({ page }) => {
  await page.goto("/");
  const featured = page.getByRole("group", { name: "Featured projects gallery" });
  await featured.getByRole("link", { name: /Commercial installation example 1/ }).click();
  await expect(page).toHaveURL("/projects#one-galle-face");
  const dialog = page.getByRole("dialog", { name: "Commercial installation example 1" });
  await expect(dialog.getByRole("status")).toHaveText("1 / 2");
  await page.keyboard.press("Escape");
  await expect(page.locator("#one-galle-face")).toBeFocused();

  await page.goBack();
  await featured.getByRole("link", { name: /Commercial projects/ }).click();
  await expect(page).toHaveURL("/projects#commercial");
  const filters = page.getByRole("group", { name: "Filter projects" });
  await expect(filters.getByRole("button", { name: "Commercial" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#project-grid li")).toHaveCount(4);

  for (const [hash, name] of [["installation-examples", "Commercial"], ["residential", "Residential"], ["repairs", "Repairs"], ["all", "All"]]) {
    await page.goto(`/projects#${hash}`);
    await expect(filters.getByRole("button", { name, exact: true })).toHaveAttribute("aria-pressed", "true");
  }

  await page.goto("/projects#softlogic");
  await expect(page.getByRole("dialog", { name: "Retractable gate example" }).getByRole("status")).toHaveText("1 / 2");
});

test("previews project photos on mouse hover and opens the displayed photo on click", async ({ page }) => {
  await page.clock.install();
  await page.goto("/projects");
  const card = page.locator("#one-galle-face");
  const cover = card.locator("[data-placeholder]");
  const initialSize = await cover.boundingBox();
  const dialog = page.getByRole("dialog");

  await card.hover();
  await page.clock.runFor(1400);
  await expect(cover).toContainText("Shutter detail");
  expect(await cover.boundingBox()).toMatchObject({ width: initialSize?.width, height: initialSize?.height });
  await card.click();
  await expect(dialog.getByRole("status")).toHaveText("2 / 2");
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(cover).toContainText("Installation overview");

  await page.locator("#page-title").hover();
  await card.hover();
  await page.clock.runFor(1400);
  await expect(cover).toContainText("Shutter detail");
  await card.press("Enter");
  await expect(dialog.getByRole("status")).toHaveText("1 / 2");
  await page.keyboard.press("Escape");

  await page.locator("#page-title").hover();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await card.hover();
  await page.clock.runFor(2800);
  await expect(cover).toContainText("Installation overview");
});

test("opens the cover when a touch visitor taps a project", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, hasTouch: true, viewport: { width: 390, height: 844 } });
  try {
    await page.goto("/projects");
    await page.locator("#one-galle-face").tap();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("status")).toHaveText("1 / 2");
    await dialog.getByRole("button", { name: "Close" }).tap();
    await expect(page.locator("#one-galle-face")).toBeFocused();
  } finally {
    await page.close();
  }
});
