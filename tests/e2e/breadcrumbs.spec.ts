import { expect, test } from "@playwright/test";
import { products, services } from "../../src/content/site-navigation";

const interiorPages = [
  { href: "/about", title: "About Us" },
  { href: "/contact", title: "Contact Us" },
  { href: "/projects", title: "Projects" },
  { href: "/testimonials", title: "Testimonials" },
  ...products.map(({ href, title }) => ({ href, title, directory: "Products" })),
  ...services.map(({ href, title }) => ({ href, title, directory: "Services" })),
];

const viewports = [[320, 16], [390, 16], [768, 48], [1024, 80], [1440, 96]] as const;

for (const interiorPage of interiorPages) {
  const { href, title } = interiorPage;
  const directory = "directory" in interiorPage ? interiorPage.directory : undefined;
  const hasPhoto = href !== "/testimonials";

  test(`${href} keeps a compact breadcrumb at the foot of the masthead`, async ({ page }) => {
    await page.goto(href);
    const masthead = page.getByRole("region", { name: title, exact: true });
    const heading = masthead.getByRole("heading", { level: 1 });
    const summary = masthead.locator("p");
    const breadcrumb = masthead.getByRole("navigation", { name: "Breadcrumb" });
    const trail = breadcrumb.getByRole("list");
    const home = trail.getByRole("link", { name: "Home" });
    const current = trail.getByText(title, { exact: true });

    await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toHaveCount(1);
    await expect(breadcrumb).toBeVisible();
    await expect(trail.getByRole("listitem")).toHaveCount(directory ? 3 : 2);
    await expect(trail.getByRole("link")).toHaveText(directory ? ["Home", directory] : ["Home"]);
    await expect(home).toHaveAttribute("href", "/");
    if (directory) {
      await expect(trail.getByRole("link", { name: directory })).toHaveAttribute("href", `/#${directory.toLowerCase()}`);
    }
    await expect(current).toHaveAttribute("aria-current", "page");
    await expect(trail.getByRole("link", { name: title, exact: true })).toHaveCount(0);
    await expect(trail.locator('[aria-hidden="true"]')).toHaveCount(directory ? 2 : 1);
    await expect(breadcrumb).toHaveCSS("background-color", hasPhoto ? "rgba(0, 0, 0, 0.32)" : "rgba(0, 0, 0, 0)");
    await expect(breadcrumb).toHaveCSS("text-transform", "uppercase");

    for (const [width, inset] of viewports) {
      await page.setViewportSize({ width, height: 900 });
      const [mastheadBox, headingBox, summaryBox, breadcrumbBox, homeBox, currentBox] = await Promise.all([
        masthead.boundingBox(), heading.boundingBox(), summary.boundingBox(), breadcrumb.boundingBox(), home.boundingBox(), current.boundingBox(),
      ]);
      const spacing = breadcrumbBox!.y - (summaryBox!.y + summaryBox!.height);
      expect(spacing).toBeGreaterThanOrEqual(0);
      expect(spacing).toBeLessThanOrEqual(14);
      if (width >= 768) expect(breadcrumbBox!.height).toBeLessThanOrEqual(32);
      if (hasPhoto) {
        const bottomInset = mastheadBox!.y + mastheadBox!.height - breadcrumbBox!.y - breadcrumbBox!.height;
        expect(bottomInset).toBeCloseTo(0, 0);
        expect(breadcrumbBox!.x).toBe(0);
        expect(breadcrumbBox!.width).toBe(width);
      }
      expect(homeBox!.height).toBeGreaterThanOrEqual(28);
      expect(homeBox!.x).toBeCloseTo(inset, 0);
      expect(headingBox!.x).toBeCloseTo(homeBox!.x, 0);
      expect(summaryBox!.x).toBeCloseTo(homeBox!.x, 0);
      expect(currentBox!.x + currentBox!.width).toBeLessThanOrEqual(width - homeBox!.x + 1);
      expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);
    }
  });
}

test("shows keyboard focus and opens the homepage directory from the breadcrumb", async ({ page }) => {
  await page.goto("/products/roller-doors");
  const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
  const productsLink = breadcrumb.getByRole("link", { name: "Products" });
  await breadcrumb.getByRole("link", { name: "Home" }).focus();
  await page.keyboard.press("Tab");
  await expect(productsLink).toBeFocused();
  await expect(productsLink).toHaveCSS("outline-color", "rgb(255, 255, 255)");
  await expect(productsLink).toHaveCSS("outline-style", "solid");
  await expect(productsLink).toHaveCSS("outline-offset", "1px");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/#products");
  await expect(page.locator("#products")).toBeInViewport();

  await page.goto("/testimonials");
  const homeLink = breadcrumb.getByRole("link", { name: "Home" });
  await homeLink.focus();
  await expect(homeLink).toHaveCSS("outline-color", "rgb(36, 36, 36)");
  await expect(homeLink).toHaveCSS("outline-style", "solid");
});
