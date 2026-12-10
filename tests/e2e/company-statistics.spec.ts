import { expect, test } from "@playwright/test";

const totals = ["13,691", "25", "3,725", "63"];
const displayedFigures = 'dd > span[aria-hidden="true"]';

for (const route of ["/", "/about"]) {
  test(`shows the archived company statistics on ${route}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);

    const section = page.getByRole("region", { name: "Company statistics" });
    const grid = section.locator("dl");
    const labels = grid.locator("dt");
    const figures = grid.locator("dd");

    await expect(labels).toHaveText([
      "Projects completed",
      "Years of experience",
      "Satisfied clients",
      "Workers employed",
    ]);
    await grid.scrollIntoViewIfNeeded();
    await expect(grid.locator(displayedFigures)).toHaveText(totals);
    await expect(grid.locator("dd > .sr-only")).toHaveText(totals);
    await expect(section.getByText("Figures from the archived company website", { exact: true })).toHaveCount(0);
    await expect(figures.first()).toHaveCSS("font-family", /^"Cormorant Garamond",/);
    await expect(figures.first()).toHaveCSS("font-variant-numeric", "lining-nums tabular-nums");
    await expect(labels.first()).toHaveCSS("font-family", /^Inter,/);
    await expect(labels.first()).toHaveCSS("text-transform", "uppercase");
    expect(await page.evaluate(async () => (await document.fonts.load("600 1rem Inter")).length)).toBe(1);

    const widths = page.viewportSize()!.width < 768 ? [320, 767] : [768, 1440];
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });

      const layout = await grid.evaluate((element) => ({
        columns: getComputedStyle(element).gridTemplateColumns.split(" ").length,
        fits: [...element.children].every((cell) => cell.scrollWidth <= cell.clientWidth),
      }));
      expect(layout.columns).toBe(width < 768 ? 2 : 4);
      expect(layout.fits).toBe(true);
      const strip = await section.evaluate((element) => {
        const rect = element.getBoundingClientRect();
        const parent = element.parentElement!.getBoundingClientRect();
        return { left: rect.left - parent.left, right: parent.right - rect.right };
      });
      expect(strip.left).toBeCloseTo(0);
      expect(strip.right).toBeCloseTo(0);
    }
  });
}

test("counts up once in about 900 ms when the statistics enter view", async ({ page }) => {
  await page.setViewportSize({ width: page.viewportSize()!.width, height: 480 });
  await page.goto("/");

  const grid = page.getByRole("region", { name: "Company statistics" }).locator("dl");
  const figures = grid.locator(displayedFigures);
  await expect(grid).not.toBeInViewport();
  await expect(figures).toHaveText(totals);

  const duration = await grid.evaluate((element, selector) => new Promise<number>((resolve, reject) => {
    const figures = [...element.querySelectorAll(selector)];
    const initialValues = figures.map((figure) => figure.textContent);
    let counted = false;
    const start = performance.now();

    const observer = new MutationObserver(() => {
      const complete = figures.every((figure, index) => figure.textContent === initialValues[index]);
      if (!complete) counted = true;
      if (counted && complete) {
        observer.disconnect();
        clearTimeout(deadline);
        resolve(performance.now() - start);
      }
    });
    const deadline = window.setTimeout(() => {
      observer.disconnect();
      reject(new Error("Company statistics did not finish within the reveal timing tolerance."));
    }, 1300);

    observer.observe(element, { childList: true, characterData: true, subtree: true });
    element.scrollIntoView({ block: "center", behavior: "instant" });
  }), displayedFigures);
  expect(duration).toBeGreaterThanOrEqual(750);
  expect(duration).toBeLessThanOrEqual(1300);
  await expect(figures).toHaveText(totals);

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(grid).not.toBeInViewport();
  await grid.scrollIntoViewIfNeeded();
  await grid.evaluate(() => new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  }));
  await expect(figures).toHaveText(totals);
});

test("counts up when the statistics are already visible at page load", async ({ page }) => {
  await page.setViewportSize({ width: page.viewportSize()!.width, height: 2000 });
  await page.goto("/about", { waitUntil: "domcontentloaded" });

  const grid = page.getByRole("region", { name: "Company statistics" }).locator("dl");
  const figures = grid.locator(displayedFigures);
  await expect(grid).toBeInViewport();
  await expect.poll(async () => (await figures.allTextContents()).join("|")).not.toBe(totals.join("|"));
  await expect(figures).toHaveText(totals, { timeout: 1500 });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("shows the final company statistics", async ({ page }) => {
    await page.goto("/");
    const grid = page.getByRole("region", { name: "Company statistics" }).locator("dl");
    await expect(grid.locator(displayedFigures)).toHaveText(totals);
  });
});
