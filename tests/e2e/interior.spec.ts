import { expect, test } from "@playwright/test";
import { products } from "../../src/content/site-navigation";
import { expectPhotoHeading } from "./expect-photo-heading";

const projectQuoteTitle = "Let’s bring your plans to life together.";

test("renders About Us in order with shared statistics and a working breadcrumb", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("About Us");
  const masthead = page.getByRole("region", { name: "About Us", exact: true });
  await expectPhotoHeading(masthead, "about-workshop");
  await expect(page.locator("main h2")).toHaveText([
    "Who We Are", "Vision", "Mission", "Australian Technology", "What sets us apart?", projectQuoteTitle,
  ]);
  const notice = page.getByRole("region", { name: "Who We Are" }).locator("figure").last();
  await expect(notice.locator("figcaption")).toHaveText("Company-name notice from the archived website");
  const noticeText = notice.locator('blockquote[lang="si"]');
  await expect(noticeText).toBeVisible();
  await expect(noticeText).toHaveText(/^අප ව්‍යාපාර.*SHUTTER 2000 PLUS \(PVT\) LTD/);
  const loadedNoticeFonts = await noticeText.evaluate(async (element) => {
    const family = getComputedStyle(element).fontFamily;
    const fonts = await document.fonts.load(`16px ${family}`, "අප");
    return fonts.map((font) => font.family.replaceAll('"', ""));
  });
  expect(loadedNoticeFonts).toContain("Noto Serif Sinhala");
  const statistics = page.getByRole("region", { name: "Company statistics" });
  await expect(statistics.getByText("Figures from the archived company website")).toBeVisible();
  await expect(statistics.locator("dd > .sr-only")).toHaveText(["13,691", "25", "3,725", "63"]);
  await expect(page.getByRole("main").getByRole("link", { name: "Contact us", exact: true })).toHaveAttribute("href", "/contact");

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

test("renders the Contact layout and its disabled preview controls", async ({ page }) => {
  await page.goto("/contact");
  const main = page.getByRole("main");
  const fields = main.getByRole("group", { name: "Enquiry fields" });
  await expect(main.getByRole("heading", { level: 1 })).toHaveText("Contact Us");
  await expect(main.getByRole("heading", { level: 2 })).toHaveText(["Call us", "Get in touch with us", "Visit our showroom", projectQuoteTitle]);
  await expect(main.locator("dt")).toHaveText(["Address", "Phone", "E-mail"]);
  const detailsSection = main.getByRole("region", { name: "Call us" });
  await expect(detailsSection.getByText(/No\. 12, Kawdana Broadway/)).toBeVisible();
  await expect(detailsSection.locator('a[href^="tel:"]')).toHaveCount(4);
  await expect(detailsSection.getByRole("link", { name: "customercare@shutter2000plus.com" }))
    .toHaveAttribute("href", "mailto:customercare@shutter2000plus.com");
  await expect(fields.getByRole("textbox")).toHaveCount(5);
  for (const [index, label] of ["Name", "E-mail", "Phone Number", "Subject", "Message"].entries()) {
    const field = fields.getByRole("textbox").nth(index);
    await expect(field).toHaveAccessibleName(label);
    await expect(field).toBeDisabled();
  }
  await expect(main.getByRole("button", { name: "Send message" })).toBeDisabled();
  await expect(main.getByRole("button", { name: "Open in Google Maps" })).toBeDisabled();
  await expect(main.locator("form")).toHaveCount(0);

  for (const width of [320, 390, 575, 576, 767, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);
    expect(await fields.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length))
      .toBe(width < 576 ? 1 : 2);
    const details = await main.getByRole("heading", { name: "Call us" }).boundingBox();
    const enquiry = await main.getByRole("heading", { name: "Get in touch with us" }).boundingBox();
    const showroom = await main.getByRole("heading", { name: "Visit our showroom" }).boundingBox();
    const map = await main.getByRole("img", { name: "Showroom map placeholder" }).boundingBox();
    expect(enquiry!.x > details!.x).toBe(width >= 768);
    expect(map!.x > showroom!.x).toBe(width >= 768);
  }
});

test("opens Testimonials from the homepage and Company footer and lays out the review cards", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "View more testimonials" }).press("Enter");
  await expect(page).toHaveURL("/testimonials");

  const main = page.getByRole("main");
  const breadcrumb = main.getByRole("navigation", { name: "Breadcrumb" });
  const reviews = main.getByRole("list", { name: "Customer reviews" });
  await expect(main.getByRole("heading", { level: 1, name: "Testimonials" })).toBeVisible();
  await expect(breadcrumb.getByText("Testimonials")).toHaveAttribute("aria-current", "page");
  await expect(reviews.getByRole("listitem")).toHaveCount(6);
  await expect(reviews.locator("img, svg")).toHaveCount(0);
  await expect(reviews.locator("blockquote")).toHaveCount(6);
  await expect(reviews.getByText("Thimira Nirasha", { exact: true })).toBeVisible();

  for (const [width, columns] of [[320, 1], [575, 1], [576, 2], [767, 2], [768, 3], [1440, 3]]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await reviews.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length)).toBe(columns);
    expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);
  }

  await main.getByRole("link", { name: "Get a quote" }).click();
  await expect(page).toHaveURL("/contact");
  await page.getByRole("navigation", { name: "Company", exact: true }).getByRole("link", { name: "Testimonials" }).click();
  await expect(page).toHaveURL("/testimonials");
  await breadcrumb.getByRole("link", { name: "Home" }).click();
  await expect(page).toHaveURL("/");
});

const quotePages = [
  { path: "/about", title: projectQuoteTitle },
  { path: "/projects", title: "Planning a similar project?" },
  { path: "/testimonials", title: "Planning your own project?" },
  { path: "/services/smart-mobile-access", title: "Ready to add smart access?" },
  { path: "/services/door-repair-and-services", title: "Need a repair or service?" },
  { path: "/services/door-branding", title: "Planning your door branding?" },
  ...products.map(({ href }) => ({ path: href, title: projectQuoteTitle })),
  { path: "/contact", title: projectQuoteTitle },
];

for (const { path, title } of quotePages) {
  test(`shows the closing quote banner on ${path}`, async ({ page }) => {
    await page.goto(path);

    const main = page.getByRole("main");
    const banner = main.getByRole("region", { name: title, exact: true });
    const heading = banner.getByRole("heading", { level: 2 });
    const contact = banner.getByRole("link");
    const photo = banner.locator("img");

    await expect(main.locator("section").last()).toHaveAttribute("aria-labelledby", "quote-title");
    await expect(photo).toHaveAttribute("src", /home-quote-roller-door\.webp/);
    await expect(photo).toHaveAttribute("alt", "");
    await expect(heading).toHaveCSS("font-family", /Cormorant Garamond/);
    await expect(banner.getByText("Begin your project", { exact: true })).toHaveCount(title === projectQuoteTitle ? 1 : 0);
    await expect(contact).toHaveCSS("font-family", /Space Mono/);
    await expect(contact).toHaveAttribute("href", path === "/contact" ? "#contact-form" : "/contact");
    expect((await banner.boundingBox())?.width).toBe(page.viewportSize()?.width);

    await contact.press("Enter");
    if (path === "/contact") {
      await expect(page).toHaveURL("/contact#contact-form");
      await expect(main.getByRole("region", { name: "Get in touch with us" })).toBeFocused();
    } else {
      await expect(page).toHaveURL("/contact");
    }
  });
}
