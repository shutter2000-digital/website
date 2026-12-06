import { expect, test } from "@playwright/test";

test("scrolls the featured projects by one card and disables controls at the ends", async ({ page }) => {
  await page.goto("/");

  const gallery = page.getByRole("group", { name: "Featured projects gallery", exact: true });
  const previous = gallery.getByRole("button", { name: /^Previous item/ });
  const next = gallery.getByRole("button", { name: /^Next item/ });
  const position = gallery.getByRole("status");
  await expect(previous).toBeDisabled();
  await expect(position).toHaveText("1 / 6");

  await next.press("Enter");
  await expect(position).toHaveText("2 / 6");
  await expect(previous).toBeEnabled();
  await previous.click();
  await expect(position).toHaveText("1 / 6");
  await expect(previous).toBeDisabled();

  const lastFirstVisible = (page.viewportSize()?.width ?? 0) >= 992 ? 3 : 6;
  for (let index = 2; index <= lastFirstVisible; index++) {
    await next.click();
    await expect(position).toHaveText(`${index} / 6`);
  }
  await expect(next).toBeDisabled();
});
