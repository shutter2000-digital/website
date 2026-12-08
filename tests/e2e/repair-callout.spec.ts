import { expect, test } from "@playwright/test";

test("keeps the repair callout readable and links to the service page", async ({ page }) => {
  await page.goto("/#services");

  const services = page.getByRole("region", { name: "What we do" });
  const callout = services.getByRole("group", { name: "Need a repair or service?" });
  const heading = callout.getByRole("heading", { level: 3 });
  const phone = callout.getByRole("button", { name: "Call for repairs" });
  const details = callout.getByRole("link", { name: "See repair services" });

  await expect(callout).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(heading).toHaveCSS("font-family", /Georgia/);
  await expect(callout.getByText("Roller door repairs and routine servicing.")).toBeVisible();
  await expect(phone).toBeDisabled();
  await expect(phone).toHaveAccessibleDescription("Calls are unavailable in this preview.");
  await expect(phone.locator('svg[aria-hidden="true"][focusable="false"]')).toBeVisible();
  await expect(callout.locator('a[href^="tel:"]')).toHaveCount(0);
  await expect(details).toHaveCSS("text-decoration-line", "underline");

  const viewport = page.viewportSize()!;
  for (const width of [320, 390, 767, 768, 1440]) {
    await page.setViewportSize({ ...viewport, width });

    const headingBox = (await heading.boundingBox())!;
    const phoneBox = (await phone.boundingBox())!;
    const detailsBox = (await details.boundingBox())!;
    for (const { x, width: elementWidth } of [headingBox, phoneBox, detailsBox]) {
      expect(x).toBeGreaterThan(0);
      expect(x + elementWidth).toBeLessThanOrEqual(width);
    }
    expect(Number.parseFloat(await heading.evaluate((el) => getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(32);
    if (width < 768) {
      expect(phoneBox.y).toBeGreaterThan(headingBox.y + headingBox.height);
    } else {
      expect(phoneBox.x).toBeGreaterThan(headingBox.x + headingBox.width);
    }
    expect(detailsBox.y).toBeGreaterThan(phoneBox.y);
  }

  await page.setViewportSize(viewport);
  await services.getByRole("list").getByRole("link").last().focus();
  await page.keyboard.press("Tab");
  await expect(details).toBeFocused();
  await expect(details).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/services/door-repair-and-services");
});
