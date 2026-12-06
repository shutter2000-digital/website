import { expect, test } from "@playwright/test";

test("opens services from the shared menu and homepage cards", async ({ page }) => {
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  const servicesMenu = nav.locator("summary").filter({ hasText: /^Services$/ });
  const smartLink = nav.getByRole("link", { name: "Easy Access with Smart Mobile App" });
  const main = page.getByRole("main");
  if (await menu.isVisible()) await menu.press("Enter");
  await servicesMenu.press("Enter");
  await smartLink.press("Enter");
  await expect(page).toHaveURL("/services/smart-mobile-access");
  await expect(main.getByRole("heading", { level: 1 })).toHaveText("Easy Access with Smart Mobile App");

  if (await menu.isVisible()) await menu.press("Enter");
  await servicesMenu.press("Enter");
  await expect(smartLink).toHaveAttribute("aria-current", "page");
  await page.keyboard.press("Escape");
  if (await menu.isVisible()) await page.keyboard.press("Escape");

  const photo = main.getByRole("button", { name: /^Enlarge photo 1 of 1/ });
  await photo.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("status")).toHaveText("1 / 1");
  await expect(dialog.getByRole("button", { name: "Previous image" })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(photo).toBeFocused();
  await expect(main.getByRole("link", { name: "Ask about compatibility" })).toHaveAttribute("href", "/contact");
  await expect(main.getByRole("link", { name: "Get a smart access quote" })).toHaveAttribute("href", "/contact");
  await main.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL("/#services");
  await expect(page.locator("#services")).toBeInViewport();

  await page.locator("#services").getByRole("link", { name: /Door Repair and Services/ }).click();
  await expect(page).toHaveURL("/services/door-repair-and-services");
  await expect(main.getByRole("heading", { level: 3 })).toHaveText(["Door repair", "Routine servicing", "After-sales support"]);
  await expect(main.getByRole("button", { name: "Call for repairs" })).toBeDisabled();
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  await main.getByRole("link", { name: "Contact the service team" }).click();
  await expect(page).toHaveURL("/contact");
});
