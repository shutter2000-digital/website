import { expect, test } from "@playwright/test";
import { expectPhotoHeading } from "./expect-photo-heading";

const projectQuoteTitle = "Let’s bring your plans to life together.";

test("renders About Us in order with shared statistics and a working breadcrumb", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("About Us");
  const masthead = page.getByRole("region", { name: "About Us", exact: true });
  await expectPhotoHeading(masthead, "about-workshop");
  const sectionTitles = ["Who We Are", "Vision", "Mission", "What sets us apart?", "Australian Technology"];
  await expect(page.locator("main h2")).toHaveText([...sectionTitles, projectQuoteTitle]);
  for (const name of sectionTitles) {
    const heading = page.getByRole("heading", { level: 2, name, exact: true });
    await expect(heading).toHaveCSS("font-family", /^Georgia,/);
    await expect(heading).toHaveCSS("font-weight", "400");
    await expect(heading).toHaveCSS("text-align", "center");
    expect(await heading.evaluate((element) => getComputedStyle(element, "::after").height)).toBe("2px");
  }
  const intro = page.getByRole("region", { name: "Who We Are" });
  const introHeading = intro.getByRole("heading", { level: 2 });
  const introFontSize = await introHeading.evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
  for (const name of sectionTitles.slice(1)) {
    const heading = page.getByRole("heading", { level: 2, name, exact: true });
    const fontSize = await heading.evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    expect(fontSize).toBeLessThan(introFontSize);
    const description = heading.locator("..").getByRole("paragraph");
    await expect(description).toHaveCSS("text-align", "center");
    expect((await description.boundingBox())!.width).toBeLessThan(540);
  }
  await expect(introHeading.locator("em")).toHaveText("Are");
  const paragraphs = intro.getByRole("paragraph");
  await expect(paragraphs).toHaveCount(2);
  const profile = paragraphs.first();
  await expect(profile).toHaveText(/^Shutter 2000 Plus makes.*The archived company profile identifies Shanthi Plastic/);
  await expect(profile).toHaveCSS("text-align", "center");
  const notice = intro.locator('blockquote[lang="si"]');
  await expect(notice).toHaveCSS("border-top-style", "solid");
  await expect(notice).toHaveCSS("border-radius", "15px");
  await expect(notice).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  const noticeText = notice.getByRole("paragraph");
  await expect(noticeText).toBeVisible();
  await expect(noticeText).toHaveText(/^අප ව්‍යාපාර.*SHUTTER 2000 PLUS \(PVT\) LTD/);
  const loadedNoticeFonts = await noticeText.evaluate(async (element) => {
    const family = getComputedStyle(element).fontFamily;
    const fonts = await document.fonts.load(`16px ${family}`, "අප");
    return fonts.map((font) => font.family.replaceAll('"', ""));
  });
  expect(loadedNoticeFonts).toContain("Noto Serif Sinhala");
  const statistics = page.getByRole("region", { name: "Company statistics" });
  await expect(statistics.locator("dd > .sr-only")).toHaveText(["13,691", "25", "3,725", "63"]);
  await expect(page.getByRole("main").getByRole("link", { name: "Contact us", exact: true })).toHaveAttribute("href", "/contact");

  for (const width of [320, 390, 767, 768, 1024, 1200, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);
    const titleBounds = (await introHeading.boundingBox())!;
    const paragraphBounds = (await profile.boundingBox())!;
    expect(titleBounds.x + titleBounds.width / 2).toBeCloseTo(width / 2, 0);
    expect(titleBounds.y + titleBounds.height).toBeLessThan(paragraphBounds.y);
    if (width >= 1024) {
      const lineWidths = await profile.locator("span").evaluateAll((lines) =>
        lines.flatMap((line) => {
          const range = document.createRange();
          range.selectNodeContents(line);
          return Array.from(range.getClientRects(), (rect) => rect.width);
        }),
      );
      expect(lineWidths).toHaveLength(4);
      expect(lineWidths).toEqual([...lineWidths].sort((first, second) => second - first));
    }
    if (width >= 1200) {
      const noticeLines = await noticeText.evaluate((element) => {
        const lineHeight = parseFloat(getComputedStyle(element).lineHeight);
        return Math.round(element.getBoundingClientRect().height / lineHeight);
      });
      expect(noticeLines).toBeLessThanOrEqual(3);
    }
    expect(await page.locator("dl").evaluate((grid) => getComputedStyle(grid).gridTemplateColumns.split(" ").length))
      .toBe(width < 768 ? 2 : 4);
    await expect(page.getByRole("link", { name: "Home", exact: true }).last()).toHaveAttribute("href", "/");
  }
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "About Us" }))
    .toHaveAttribute("aria-current", "page");
  await page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Home" }).click();
  await expect(page).toHaveURL("/");
});

test("renders the Contact layout and updates the local enquiry action", async ({ page }) => {
  await page.route("https://www.google.com/maps?**", (route) => route.fulfill({ body: "Map preview" }));
  await page.goto("/contact");
  const main = page.getByRole("main");
  const fields = main.getByRole("group", { name: "Enquiry fields" });
  await expect(main.getByRole("heading", { level: 1 })).toHaveText("Contact Us");
  await expect(main.getByRole("heading", { level: 2 })).toHaveText(["Contact us", "Get in touch with us", "Visit our showroom"]);
  await expect(main.getByRole("heading", { level: 2, name: "Get in touch with us" })).toHaveCSS("font-family", /Cormorant Garamond/);
  await expect(main.locator("section").last()).toHaveAccessibleName("Visit our showroom");
  await expect(main.locator("dt")).toHaveText(["Address", "Phone", "E-mail"]);
  const detailsHeading = page.getByRole("heading", { level: 2, name: "Contact us", exact: true });
  const detailsSection = main.getByRole("region", { name: "Contact us", exact: true }).filter({ has: detailsHeading });
  await expect(detailsSection.getByText(/No\. 12, Kawdana Broadway/)).toBeVisible();
  await expect(detailsSection.locator('a[href^="tel:"]')).toHaveCount(4);
  await expect(detailsSection.getByRole("link", { name: "customercare@shutter2000plus.com" }))
    .toHaveAttribute("href", "mailto:customercare@shutter2000plus.com");
  await expect(fields.getByRole("textbox")).toHaveCount(5);
  await expect(fields.getByText("Phone Number", { exact: true })).toHaveCSS("font-family", /Inter/);
  for (const [index, label] of ["Name", "E-mail", "Phone Number", "Subject", "Message"].entries()) {
    const field = fields.getByRole("textbox").nth(index);
    await expect(field).toHaveAccessibleName(label);
    await expect(field).toBeEditable();
  }
  const send = main.getByRole("button", { name: "Send message" });
  const name = fields.getByRole("textbox", { name: "Name", exact: true });
  const email = fields.getByRole("textbox", { name: "E-mail" });
  const subject = fields.getByRole("textbox", { name: "Subject" });
  await expect(send).toBeDisabled();
  await expect(send).toHaveCSS("background-color", "rgb(252, 236, 237)");
  await name.fill("Preview Visitor");
  await email.fill("not-an-email");
  await subject.fill("Sample enquiry");
  await expect(send).toBeDisabled();
  await email.fill("visitor@example.com");
  await expect(send).toBeEnabled();
  await expect(send).toHaveCSS("background-color", "rgb(220, 26, 34)");
  await send.click();
  await expect(main.getByRole("status")).toHaveText("Preview complete. No message was sent.");
  await expect(page).toHaveURL("/contact");
  await subject.fill("   ");
  await expect(send).toBeDisabled();
  const directions = main.getByRole("link", { name: "Open in Google Maps" });
  await expect(directions).toHaveCSS("background-color", "rgb(220, 26, 34)");
  const map = main.getByTitle("Shutter 2000 Plus showroom map");
  await expect(directions).toHaveAttribute("href", /!3d6\.8435863!4d79\.8737727/);
  await expect(directions).toHaveAttribute("target", "_blank");
  await expect(directions).toHaveAttribute("rel", "noopener");
  await page.context().route("https://www.google.com/maps/place/**", (route) => route.fulfill({ body: "Directions preview" }));
  const [directionsTab] = await Promise.all([page.waitForEvent("popup"), directions.click()]);
  await expect(directionsTab).toHaveURL(/!3d6\.8435863!4d79\.8737727/);
  await expect(page).toHaveURL("/contact");
  await directionsTab.close();
  await expect(map).toHaveAttribute("src", /q=6\.8435863%2C79\.8737727/);
  await expect(map).toHaveAttribute("loading", "lazy");
  await expect(main.locator("form")).toHaveCount(0);

  for (const width of [320, 390, 575, 576, 767, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);
    expect(await fields.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length))
      .toBe(width < 576 ? 1 : 2);
    const details = await detailsHeading.boundingBox();
    const enquiry = await main.getByRole("region", { name: "Get in touch with us" }).boundingBox();
    const showroom = await main.getByRole("heading", { name: "Visit our showroom" }).boundingBox();
    const mapBox = await map.boundingBox();
    expect(enquiry!.x > details!.x).toBe(width >= 768);
    expect(mapBox!.x > showroom!.x).toBe(width >= 768);
  }

  const address = detailsSection.getByText("Address", { exact: true });
  const phone = detailsSection.getByText("Phone", { exact: true });
  expect((await phone.boundingBox())!.x).toBeGreaterThan((await address.boundingBox())!.x);
  await page.setViewportSize({ width: 390, height: 844 });
  expect((await phone.boundingBox())!.y).toBeGreaterThan((await address.boundingBox())!.y);
  expect((await phone.boundingBox())!.x).toBe((await address.boundingBox())!.x);
});

test("opens Testimonials from the homepage and Company footer and lays out the review cards", async ({ page }) => {
  await page.goto("/");
  const homeCard = page.getByRole("list", { name: "Customer testimonials" }).locator("figure").first();
  const homeCardBackground = await homeCard.evaluate((card) => getComputedStyle(card).backgroundImage);
  const homeQuoteSize = await homeCard.locator("blockquote").evaluate((quote) => parseFloat(getComputedStyle(quote).fontSize));
  expect(homeCardBackground).toContain("linear-gradient");
  await page.getByRole("link", { name: "View more testimonials" }).press("Enter");
  await expect(page).toHaveURL("/testimonials");

  const main = page.getByRole("main");
  const breadcrumb = main.getByRole("navigation", { name: "Breadcrumb" });
  const reviews = main.getByRole("list", { name: "Customer reviews" });
  await expect(main.getByRole("heading", { level: 1, name: "Testimonials" })).toBeVisible();
  const mastheadImage = main.getByRole("region", { name: "Testimonials" }).locator("img");
  await expect(mastheadImage).toHaveAttribute("src", /gates\.webp/);
  await expect.poll(() => mastheadImage.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await expect(breadcrumb.getByText("Testimonials")).toHaveAttribute("aria-current", "page");
  await expect(reviews.getByRole("listitem")).toHaveCount(6);
  await expect(reviews.locator("img, svg")).toHaveCount(0);
  await expect(reviews.locator("blockquote")).toHaveCount(6);
  await expect(reviews.getByText("Thimira Nirasha", { exact: true })).toBeVisible();
  await expect(reviews.locator("figure").first()).toHaveCSS("background-image", homeCardBackground);
  const gridQuote = reviews.locator("blockquote").first();
  await expect(gridQuote).toHaveCSS("font-style", "italic");
  expect(await gridQuote.evaluate((quote) => parseFloat(getComputedStyle(quote).fontSize))).toBeLessThan(homeQuoteSize);
  await expect(reviews.locator("figcaption").first()).toHaveCSS("text-transform", "uppercase");

  for (const [width, columns] of [[320, 1], [575, 1], [576, 2], [1023, 2], [1024, 3], [1440, 3]]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await reviews.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length)).toBe(columns);
    expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(width);
  }

  await main.getByRole("link", { name: "Get a project quote" }).click();
  await expect(page).toHaveURL("/contact");
  await page.getByRole("navigation", { name: "Company", exact: true }).getByRole("link", { name: "Testimonials" }).click();
  await expect(page).toHaveURL("/testimonials");
  await breadcrumb.getByRole("link", { name: "Home" }).click();
  await expect(page).toHaveURL("/");
});

const quotePages = [
  ["/about", projectQuoteTitle, "Begin your project", "Contact us"],
  ["/products/roller-doors", "Find a roller door for your opening", "Roller door enquiries", "Get a roller door quote"],
  ["/products/roller-shutters", "Choose a shutter for your premises", "Roller shutter enquiries", "Get a shutter quote"],
  ["/products/gates", "Plan a gate for your entrance", "Gate enquiries", "Get a gate quote"],
  ["/products/fire-resistant-shutters", "Discuss your shutter requirements", "Fire-resistant shutter enquiries", "Ask about fire shutters"],
  ["/products/retractable-gates", "Make room for a retractable gate", "Retractable gate enquiries", "Get a retractable gate quote"],
  ["/products/door-accessories", "Find a fitting for your door", "Door hardware enquiries", "Ask about door hardware"],
  ["/services/smart-mobile-access", "Ready to add smart access?", "Smart access enquiries", "Get a smart access quote"],
  ["/services/door-repair-and-services", "Need a repair or service?", "Repairs and servicing", "Contact the service team"],
  ["/services/door-branding", "Planning your door branding?", "Door branding enquiries", "Get a branding quote"],
  ["/projects", "Planning a similar project?", "Project enquiries", "Discuss your project"],
  ["/testimonials", "Planning your own project?", "New project enquiries", "Get a project quote"],
];

for (const [path, title, eyebrow, label] of quotePages) {
  test(`shows the closing quote banner on ${path}`, async ({ page }) => {
    await page.goto(path);

    const main = page.getByRole("main");
    const banner = main.getByRole("region", { name: title, exact: true });
    const heading = banner.getByRole("heading", { level: 2 });
    const contact = banner.getByRole("link", { name: label, exact: true });
    const photo = banner.locator("img");

    await expect(main.locator("section").last()).toHaveAttribute("aria-labelledby", "quote-title");
    await expect(photo).toHaveAttribute("src", /home-quote-roller-door\.webp/);
    await expect(photo).toHaveAttribute("alt", "");
    await expect(heading).toHaveCSS("font-family", /Cormorant Garamond/);
    await expect(banner.getByText(eyebrow, { exact: true })).toBeVisible();
    await expect(heading.locator("em")).toBeVisible();
    await expect(banner.locator("p").last()).toHaveText(/\S.*\S/);
    await expect(banner.locator("p")).toHaveCount(2);
    await expect(contact).toHaveCSS("font-family", /Space Mono/);
    await expect(contact).toHaveAttribute("href", "/contact");
    expect((await banner.boundingBox())?.width).toBe(page.viewportSize()?.width);

    await page.setViewportSize({ width: 320, height: 900 });
    await banner.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    expect(await banner.evaluate((section) => section.scrollWidth)).toBe(320);

    await contact.press("Enter");
    await expect(page).toHaveURL("/contact");
  });
}
