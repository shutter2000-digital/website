import { expect, test } from "@playwright/test";

test("links showroom and contact details to their exact destinations", async ({ page }) => {
  await page.goto("/contact");

  const address = page.getByRole("link", { name: /Shutter 2000 Plus \(Pvt\) Ltd.*No\. 12, Kawdana Broadway.*Dehiwala, Sri Lanka/ });
  await expect(address).toHaveAttribute("href", "https://maps.app.goo.gl/E6LVtLf1XK4nHvSb8");
  await expect(address).toHaveAttribute("target", "_blank");

  const map = page.getByTitle("Shutter 2000 Plus showroom on Google Maps");
  await expect(map).toHaveAttribute("src", "https://www.google.com/maps?output=embed&q=6.8435863%2C79.8737727&z=17");
  await expect(page.getByRole("link", { name: "Get Directions" })).toHaveAttribute("href", "https://maps.app.goo.gl/E6LVtLf1XK4nHvSb8");

  const contactDetails = page.getByRole("region", { name: "Call us" });
  for (const phone of ["+94 11 271 6572", "+94 11 272 5229", "+94 11 505 2000", "+94 75 940 0025"]) {
    await expect(contactDetails.getByRole("link", { name: phone, exact: true })).toHaveAttribute("href", `tel:${phone.replaceAll(" ", "")}`);
  }
  await expect(contactDetails.getByRole("link", { name: "customercare@shutter2000plus.com" })).toHaveAttribute("href", "mailto:customercare@shutter2000plus.com");
});

test("validates required contact fields and clearly keeps preview submissions disabled", async ({ page }) => {
  await page.goto("/contact");
  const form = page.locator("#contact-form form");
  const name = form.locator("#name");
  const email = form.locator("#email");
  const phone = form.locator("#phone");
  const subject = form.locator("#subject");
  const message = form.locator("#message");

  await expect(name).toHaveAttribute("required", "");
  await expect(email).toHaveAttribute("required", "");
  await expect(subject).toHaveAttribute("required", "");
  await expect(phone).not.toHaveAttribute("required", "");
  await expect(message).not.toHaveAttribute("required", "");
  await form.getByRole("button", { name: "Check message" }).click();
  await expect(form.getByRole("alert")).toHaveText("Please correct the highlighted fields.");
  await expect(name).toBeFocused();
  await expect(form.locator("#name-error")).toHaveText("Name is required.");
  await expect(form.locator("#email-error")).toHaveText("E-mail is required.");
  await expect(form.locator("#subject-error")).toHaveText("Subject is required.");

  await name.fill("Sample visitor");
  await email.fill("not-an-email");
  await subject.fill("Showroom visit");
  await form.getByRole("button", { name: "Check message" }).click();
  await expect(form.locator("#email-error")).toHaveText("Enter a valid e-mail address.");

  await email.fill("visitor@example.com");
  await form.getByRole("button", { name: "Check message" }).click();
  await expect(form.getByRole("status")).toHaveText("Your details passed the form checks. No message was sent; submission is disabled in this preview.");
  await expect(page).toHaveURL("/contact");
});

test("stacks the contact and showroom layouts at narrow widths without horizontal overflow", async ({ page }) => {
  await page.goto("/contact");
  for (const width of [320, 390, 767, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);
    const columns = await page.locator("#showroom-title").locator("..").locator("..")
      .evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length);
    expect(columns).toBe(width >= 768 ? 12 : 1);
    expect(await page.getByTitle("Shutter 2000 Plus showroom on Google Maps").boundingBox()).toMatchObject({ width: expect.any(Number) });
  }
});
