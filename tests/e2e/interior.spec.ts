import { expect, test } from "@playwright/test";

test("renders About Us in order with shared statistics and a working breadcrumb", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("About Us");
  await expect(page.locator("main h2")).toHaveText([
    "Who We Are", "Vision", "Mission", "Australian Technology", "What sets us apart?", "Get a quote",
  ]);
  await expect(page.getByRole("region", { name: "Company statistics" }).locator("dd")).toHaveText(["—", "—", "—", "—"]);
  await expect(page.getByRole("button", { name: "Contact us", exact: true })).toBeDisabled();

  for (const width of [320, 390, 767, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);
    expect(await page.locator("dl").evaluate((grid) => getComputedStyle(grid).gridTemplateColumns.split(" ").length))
      .toBe(width < 768 ? 2 : 4);
    await expect(page.getByRole("link", { name: "Home", exact: true }).last()).toHaveAttribute("href", "/");
  }
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "About Us" }))
    .toHaveAttribute("aria-current", "page");
  await page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Home" }).click();
  await expect(page).toHaveURL("/");
});
