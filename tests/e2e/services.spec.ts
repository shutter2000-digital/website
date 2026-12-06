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

test("jumps to branding samples and restores inline position and focus after enlarging", async ({ page }) => {
  await page.goto("/");
  await page.locator("#services").getByRole("link", { name: /Door Branding/ }).click();
  await expect(page).toHaveURL("/services/door-branding");
  await page.getByRole("link", { name: "View branding samples" }).press("Enter");
  await expect(page).toHaveURL("/services/door-branding#branding-samples");
  const heading = page.getByRole("heading", { name: "Door branding samples" });
  await expect(heading).toBeFocused();
  await expect(heading).toBeInViewport();

  const gallery = page.getByRole("group", { name: "Door branding samples" });
  const previous = gallery.getByRole("button", { name: /^Previous item/ });
  const next = gallery.getByRole("button", { name: /^Next item/ });
  await expect(gallery.getByRole("status")).toHaveText("1 / 2");
  await expect(previous).toBeDisabled();
  await expect(gallery.getByRole("button", { name: /Promotional storefront graphics/ })).toBeVisible();
  await next.click();
  await expect(gallery.getByRole("status")).toHaveText("2 / 2");
  await expect(next).toBeDisabled();

  const trigger = gallery.getByRole("button", { name: /Multi-brand shutter graphics/ });
  await trigger.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Door branding samples" });
  await expect(dialog.getByRole("status")).toHaveText("2 / 2");
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByRole("status")).toHaveText("1 / 2");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(gallery.getByRole("status")).toHaveText("2 / 2");
  await previous.click();
  await expect(gallery.getByRole("status")).toHaveText("1 / 2");
  await expect(page.getByRole("link", { name: "Get a branding quote" })).toHaveAttribute("href", "/contact");
});

test("moves through branding samples with touch and restores the tapped photo", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, hasTouch: true, viewport: { width: 390, height: 844 } });
  try {
    await page.goto("/services/door-branding");
    await page.getByRole("link", { name: "View branding samples" }).tap();
    await expect(page.locator("#branding-samples")).toBeFocused();
    const gallery = page.getByRole("group", { name: "Door branding samples" });
    await gallery.getByRole("button", { name: /^Next item/ }).tap();
    const trigger = gallery.getByRole("button", { name: /Multi-brand shutter graphics/ });
    await trigger.tap();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("status")).toHaveText("2 / 2");
    await dialog.getByRole("button", { name: "Close" }).tap();
    await expect(trigger).toBeFocused();
    await expect(gallery.getByRole("status")).toHaveText("2 / 2");
  } finally {
    await page.close();
  }
});
