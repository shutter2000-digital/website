import { expect, test } from "@playwright/test";

test("lays out the homepage service cards and exposes their keyboard focus", async ({ page }) => {
  await page.goto("/#services");
  const section = page.getByRole("region", { name: "What we do", exact: true });
  const cards = section.getByRole("list").getByRole("link");
  const smartAccess = section.getByRole("link", { name: "Easy Access with Smart Mobile App", exact: true });
  const repairs = section.getByRole("link", { name: "Door Repair and Services", exact: true });
  const branding = section.getByRole("link", { name: "Door Branding", exact: true });

  await expect(section).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(section.locator("img, picture, [data-placeholder]")).toHaveCount(0);
  await expect(section.getByRole("heading", { level: 2 })).toBeInViewport();
  await expect(cards).toHaveCount(3);
  await expect(cards.locator("svg.lucide-arrow-right")).toHaveCount(0);
  const phone = smartAccess.locator("svg.lucide-smartphone");
  const repairBox = repairs.locator("svg.lucide-square");
  const shutter = branding.locator("svg.lucide-panel-top");
  await expect(repairs.locator("svg.lucide-square + svg.lucide-wrench")).toBeVisible();
  await expect(branding.locator("svg.lucide-panel-top + span + svg.lucide-paintbrush")).toBeVisible();
  await expect(section.locator('svg:not([aria-hidden="true"][focusable="false"])')).toHaveCount(0);
  await expect(section.getByRole("button", { name: "Call for repairs" })).toBeDisabled();
  await expect(section.locator('a[href^="tel:"]')).toHaveCount(0);

  const viewport = page.viewportSize()!;
  for (const width of [320, 390, 767, 768, 1440]) {
    await page.setViewportSize({ ...viewport, width });
    const boxes = await cards.evaluateAll((links) => links.map((link) => {
      const { left, top, right } = link.getBoundingClientRect();
      return { left, top, right };
    }));
    expect(new Set(boxes.map(({ top }) => top)).size).toBe(width >= 768 ? 1 : 3);
    for (const { left, right } of boxes) {
      expect(left).toBeGreaterThanOrEqual(0);
      expect(right).toBeLessThanOrEqual(width);
    }
    for (const [index, icon] of [phone, repairBox, shutter].entries()) {
      await expect(icon).toHaveCSS("width", width === 1440 ? "64px" : "56px");
      const card = cards.nth(index);
      const heading = card.getByRole("heading");
      await expect(heading).toHaveCSS("text-align", "center");
      await expect(card.locator("p")).toHaveCSS("text-align", "center");
      const iconBox = (await icon.boundingBox())!;
      const headingBox = (await heading.boundingBox())!;
      const { left, right } = boxes[index];
      expect(iconBox.x + iconBox.width / 2).toBeCloseTo((left + right) / 2, 0);
      expect(iconBox.y + iconBox.height).toBeLessThan(headingBox.y);
    }
  }

  await page.setViewportSize(viewport);
  await smartAccess.hover();
  await expect(smartAccess).toHaveCSS("background-color", "rgb(244, 244, 244)");
  await expect(smartAccess.getByRole("heading")).toHaveCSS("text-decoration-line", "underline");
  await smartAccess.focus();
  await page.keyboard.press("Tab");
  await expect(repairs).toBeFocused();
  await expect(repairs).toHaveCSS("outline-color", "rgb(36, 36, 36)");
  await expect(repairs).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Shift+Tab");
  await expect(smartAccess).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/services/smart-mobile-access");

  await page.goto("/#services");
  await repairs.click();
  await expect(page).toHaveURL("/services/door-repair-and-services");

  await page.goto("/#services");
  await branding.click();
  await expect(page).toHaveURL("/services/door-branding");
});
