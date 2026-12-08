import { expect, test } from "@playwright/test";
import { expectPhotoHeading } from "./expect-photo-heading";

test("filters the responsive portfolio and uses accessible photo galleries", async ({ page }) => {
  await page.goto("/projects");
  const grid = page.locator("#project-grid");
  const filters = page.getByRole("group", { name: "Filter projects" });
  const heading = page.getByRole("heading", { level: 1, name: "Projects" });
  const intro = page.getByText("Selected roller door, shutter, and gate work for homes and businesses.");
  await expect(grid.getByRole("listitem")).toHaveCount(6);
  await expectPhotoHeading(page.getByRole("region", { name: "Projects", exact: true }), "projects");
  await expect(heading).toHaveCSS("font-family", /Georgia/);
  await expect(page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");

  for (const width of [320, 390, 767, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const desktop = width >= 768;
    expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);
    expect(await grid.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length))
      .toBe(desktop ? 2 : 1);
    expect(await grid.locator("li [data-placeholder]").evaluateAll((covers) =>
      covers.map((cover) => getComputedStyle(cover).aspectRatio))).toEqual(
      desktop ? ["4 / 3", "1 / 1", "1 / 1", "4 / 3", "4 / 3", "1 / 1"] : Array(6).fill("4 / 3"),
    );

    const titleBox = (await heading.boundingBox())!;
    const introBox = (await intro.boundingBox())!;
    expect(introBox.y).toBeGreaterThanOrEqual(titleBox.y + titleBox.height);
    const firstCard = (await grid.locator("li").nth(0).boundingBox())!;
    const secondCard = (await grid.locator("li").nth(1).boundingBox())!;
    if (desktop) {
      expect(secondCard.x).toBeGreaterThan(firstCard.x);
      expect(secondCard.y).toBeGreaterThan(firstCard.y);
      expect(secondCard.y).toBeLessThan(firstCard.y + firstCard.height);
    } else {
      expect(secondCard.x).toBe(firstCard.x);
      expect(secondCard.y).toBeGreaterThan(firstCard.y + firstCard.height);
    }
  }

  await filters.getByRole("button", { name: "Residential" }).click();
  await expect(filters.getByRole("button", { name: "Residential" })).toHaveAttribute("aria-pressed", "true");
  await expect(grid.getByRole("listitem")).toHaveCount(1);
  const single = grid.getByRole("button", { name: /Residential installation/ });
  await single.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveAccessibleName("Residential installation");
  await expect(dialog.getByRole("status")).toHaveText("1 / 1");
  await expect(dialog.getByRole("button", { name: "Next image" })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(single).toBeFocused();

  await filters.getByRole("button", { name: "Repairs" }).click();
  await expect(grid.getByRole("listitem")).toHaveCount(1);
  const repair = grid.getByRole("button", { name: "Pitakotte shutter repair" });
  await expect(repair).toHaveAccessibleDescription("Roller shutter repair and repainting");
  await repair.press("Enter");
  await expect(dialog.getByText("Completed", { exact: true })).toBeVisible();
  await dialog.getByRole("button", { name: "Next image" }).click();
  await expect(dialog.getByText("During repair", { exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(repair).toBeFocused();

  await filters.getByRole("button", { name: "Commercial" }).click();
  await expect(grid.getByRole("listitem")).toHaveCount(4);
  await expect(grid.getByRole("button", { name: "New Manning Market" })).toHaveAccessibleDescription("Roller shutter door · Peliyagoda");
  await expect(grid.getByRole("button", { name: "Softlogic" })).toHaveAccessibleDescription("Retractable gate");
  const project = grid.getByRole("button", { name: /One Galle Face/ });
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
  for (const [id, name, position] of [
    ["one-galle-face", "One Galle Face", "1 / 2"],
    ["new-manning-market", "New Manning Market", "1 / 1"],
    ["cinnamon-life", "Cinnamon Life", "1 / 2"],
  ]) {
    await page.goto("/");
    const tile = page.getByRole("region", { name: "Featured Projects" })
      .getByRole("link", { name: `View project ${name}` });
    if (id === "one-galle-face") await tile.press("Enter");
    else await tile.click();
    await expect(page).toHaveURL(`/projects#${id}`);
    const dialog = page.getByRole("dialog", { name });
    await expect(dialog.getByRole("status")).toHaveText(position);
    await page.keyboard.press("Escape");
    await expect(page.locator(`#${id}`)).toBeFocused();
  }

  await page.goto("/projects#commercial");
  await expect(page).toHaveURL("/projects#commercial");
  const filters = page.getByRole("group", { name: "Filter projects" });
  await expect(filters.getByRole("button", { name: "Commercial" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#project-grid li")).toHaveCount(4);

  for (const [hash, name] of [["installation-examples", "Commercial"], ["residential", "Residential"], ["repairs", "Repairs"], ["all", "All"]]) {
    await page.goto(`/projects#${hash}`);
    await expect(filters.getByRole("button", { name, exact: true })).toHaveAttribute("aria-pressed", "true");
  }

  await page.goto("/projects#softlogic");
  await expect(page.getByRole("dialog", { name: "Softlogic" }).getByRole("status")).toHaveText("1 / 2");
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
