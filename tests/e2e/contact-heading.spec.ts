import { expect, test } from "@playwright/test";
import { expectPhotoHeading } from "./expect-photo-heading";

test("shows the Contact Us photo heading and breadcrumb", async ({ page }) => {
  await page.goto("/contact");
  const masthead = page.getByRole("region", { name: "Contact Us", exact: true })
    .filter({ has: page.getByRole("heading", { level: 1 }) });
  await expectPhotoHeading(masthead, "contact");
  await expect(masthead.getByRole("heading", { level: 1 })).toHaveText("Contact Us");
  await masthead.getByRole("link", { name: "Home" }).press("Enter");
  await expect(page).toHaveURL("/");
});
