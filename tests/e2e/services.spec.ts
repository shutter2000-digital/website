import { expect, test } from "@playwright/test";
import { expectPhotoHeading } from "./expect-photo-heading";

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
  await expectPhotoHeading(main.getByRole("region", { name: "Easy Access with Smart Mobile App", exact: true }), "smart-mobile-access-phone");

  if (await menu.isVisible()) await menu.press("Enter");
  await servicesMenu.press("Enter");
  await expect(smartLink).toHaveAttribute("aria-current", "page");
  await page.keyboard.press("Escape");
  if (await menu.isVisible()) await page.keyboard.press("Escape");

  const photo = main.getByRole("img", { name: /a phone on a stand shows door controls/i });
  await expect(photo).toBeVisible();
  await expect.poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await expect(main.getByText("Illustrative smart access setup")).toBeVisible();
  await expect(main.getByRole("button", { name: /enlarge photo/i })).toHaveCount(0);
  await photo.click();
  await expect(page.getByRole("dialog")).toHaveCount(0);

  const compatibility = main.getByRole("link", { name: "Ask about compatibility" });
  const quote = main.getByRole("link", { name: "Get a smart access quote" });
  await expect(compatibility).toHaveAttribute("href", "/contact");
  await expect(quote).toHaveAttribute("href", "/contact");
  await compatibility.press("Tab");
  await expect(quote).toBeFocused();
  await main.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL("/#services");
  await expect(page.locator("#services")).toBeInViewport();

  await page.locator("#services").getByRole("link", { name: /Door Repair and Services/ }).click();
  await expect(page).toHaveURL("/services/door-repair-and-services");
  await expectPhotoHeading(main.getByRole("region", { name: "Door Repair and Services", exact: true }), "door-repair-and-services-tools");
  await expect(main.getByRole("heading", { level: 3 })).toHaveText(["Door repair", "Routine servicing", "After-sales support"]);
  await expect(main.getByRole("button", { name: "Call for repairs" })).toBeDisabled();
  await expect(main.locator('a[href^="tel:"]')).toHaveCount(0);
  const repairPhoto = main.getByRole("button", { name: /Illustrative garage door mechanism/ });
  await expect(repairPhoto.getByRole("img")).toHaveAttribute("alt", /torsion spring, steel shaft and mounting bracket/);
  await repairPhoto.click();
  const repairGallery = page.getByRole("dialog", { name: "Door Repair and Services" });
  await expect(repairGallery.getByRole("status")).toHaveText("1 / 1");
  await expect.poll(() => repairGallery.locator("img").first().evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await page.keyboard.press("Escape");
  await expect(repairPhoto).toBeFocused();
  await main.getByRole("link", { name: "Contact the service team" }).click();
  await expect(page).toHaveURL("/contact");
});

test("jumps to the branding cover and restores focus after viewing both photos", async ({ page }) => {
  await page.goto("/");
  await page.locator("#services").getByRole("link", { name: /Door Branding/ }).click();
  await expect(page).toHaveURL("/services/door-branding");
  await expectPhotoHeading(page.getByRole("region", { name: "Door Branding", exact: true }), "door-branding");
  await page.getByRole("link", { name: "View branding samples" }).press("Enter");
  await expect(page).toHaveURL("/services/door-branding#branding-samples");
  const heading = page.getByRole("heading", { name: "Door branding samples" });
  await expect(heading).toBeFocused();
  await expect(heading).toBeInViewport();

  const gallery = page.locator("#service-media");
  await expect(gallery.getByRole("status")).toHaveCount(0);
  await expect(gallery.locator('[data-placeholder="true"], figcaption')).toHaveCount(0);
  const trigger = gallery.getByRole("button", { name: /Multi-brand shutter graphics/ });
  await expect(trigger.locator("svg.lucide-zoom-in")).toBeVisible();
  await trigger.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Door branding samples" });
  await expect(dialog.getByRole("status")).toHaveText("1 / 2");
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("status")).toHaveText("2 / 2");
  await expect.poll(() => dialog.locator('[data-placeholder="false"] img').first().evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(page.getByRole("link", { name: "Get a branding quote" })).toHaveAttribute("href", "/contact");
});

test("moves through branding samples by touch in the dialog", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, hasTouch: true, viewport: { width: 390, height: 844 } });
  try {
    await page.goto("/services/door-branding");
    await page.getByRole("link", { name: "View branding samples" }).tap();
    await expect(page.locator("#branding-samples")).toBeFocused();
    const trigger = page.getByRole("button", { name: /Multi-brand shutter graphics/ });
    await trigger.tap();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("status")).toHaveText("1 / 2");
    await dialog.getByRole("button", { name: "Next image" }).tap();
    await expect(dialog.getByRole("status")).toHaveText("2 / 2");
    await dialog.getByRole("button", { name: "Close" }).tap();
    await expect(trigger).toBeFocused();
  } finally {
    await page.close();
  }
});
