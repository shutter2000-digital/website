import { expect, test } from "@playwright/test";
import { getIndexableOrigin } from "../../src/lib/seo/config";

const publicPaths = [
  "/", "/about", "/contact", "/projects", "/testimonials",
  "/products/roller-doors", "/products/roller-shutters", "/products/gates",
  "/products/fire-resistant-shutters", "/products/retractable-gates", "/products/door-accessories",
  "/services/smart-mobile-access", "/services/door-repair-and-services", "/services/door-branding",
];

const origin = getIndexableOrigin({
  NODE_ENV: "production",
  WEBSITE_INDEXABLE: process.env.WEBSITE_INDEXABLE,
  WEBSITE_CANONICAL_ORIGIN: process.env.WEBSITE_CANONICAL_ORIGIN,
});

test("renders unique search metadata and the expected indexing signals on every public route", async ({ page, request }) => {
  await page.route("https://www.google.com/maps?**", (route) => route.fulfill({ body: "Map preview" }));
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const images = new Set<string>();

  for (const path of publicPaths) {
    const response = await page.goto(path, { waitUntil: "domcontentloaded" });
    expect(response?.status(), path).toBe(200);
    const title = await page.title();
    expect(title).toMatch(/\S.+ \| Shutter 2000 Plus$/);
    titles.add(title);

    const description = await page.locator('head meta[name="description"]').getAttribute("content");
    expect(description?.trim().length, path).toBeGreaterThan(40);
    descriptions.add(description!);
    const canonical = page.locator('head link[rel="canonical"]');
    const ogUrl = page.locator('head meta[property="og:url"]');
    const robots = page.locator('head meta[name="robots"]');
    const structuredData = page.locator('script[type="application/ld+json"]');
    if (!origin) {
      await expect(robots).toHaveAttribute("content", /\bnoindex\b/);
      await expect(robots).toHaveAttribute("content", /\bnofollow\b/);
      await expect(canonical).toHaveCount(0);
      await expect(ogUrl).toHaveCount(0);
      await expect(structuredData).toHaveCount(0);
      continue;
    }

    const url = new URL(path, origin).href;
    await expect(robots).toHaveCount(0);
    expect(new URL((await canonical.getAttribute("href"))!).href).toBe(url);
    expect(new URL((await ogUrl.getAttribute("content"))!).href).toBe(url);
    await expect(page.locator('head meta[property="og:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('head meta[property="og:description"]')).toHaveAttribute("content", description!);
    await expect(page.locator('head meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    const socialImage = new URL((await page.locator('head meta[property="og:image"]').getAttribute("content"))!);
    expect(socialImage.origin).toBe(origin.origin);
    await expect(page.locator('head meta[name="twitter:image"]')).toHaveAttribute("content", socialImage.href);
    if (!images.has(socialImage.pathname)) {
      const image = await request.get(socialImage.pathname);
      await expect(image).toBeOK();
      expect(image.headers()["content-type"]).toMatch(/^image\//);
      images.add(socialImage.pathname);
    }

    const schema = JSON.parse((await structuredData.textContent())!);
    if (path === "/") {
      expect(schema["@graph"].map((item: { "@type": string }) => item["@type"])).toEqual(["Organization", "WebSite"]);
    } else {
      expect(schema["@type"]).toBe("BreadcrumbList");
      expect(schema.itemListElement.at(-1).item).toBe(url);
      expect(schema.itemListElement.map((item: { name: string }) => item.name))
        .toEqual(await page.getByRole("navigation", { name: "Breadcrumb" }).locator("a, [aria-current=page]").allTextContents());
    }
  }

  expect(titles.size).toBe(publicPaths.length);
  expect(descriptions.size).toBe(publicPaths.length);
});

test("serves a matching sitemap and keeps removed and missing pages out of search", async ({ page, request }) => {
  const robots = await request.get("/robots.txt");
  await expect(robots).toBeOK();
  const directives = await robots.text();
  const sitemap = await request.get("/sitemap.xml");
  if (origin) {
    expect(directives).toContain("Allow: /");
    expect(directives).toContain(`Sitemap: ${new URL("/sitemap.xml", origin).href}`);
    await expect(sitemap).toBeOK();
    expect(sitemap.headers()["content-type"]).toContain("xml");
    const locations = Array.from((await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url);
    expect(locations.sort()).toEqual(publicPaths.map((path) => new URL(path, origin).href).sort());
  } else {
    expect(directives).toContain("Disallow: /");
    expect(directives).not.toContain("Sitemap:");
    expect(sitemap.status()).toBe(404);
  }

  for (const path of ["/preview", "/design-system", "/products/unknown", "/services/unknown", "/unknown"]) {
    const response = await page.goto(path, { waitUntil: "domcontentloaded" });
    expect(response?.status(), path).toBe(404);
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /\bnoindex\b/);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  }
});

test("permanently redirects the legacy company, product and service URLs", async ({ request }) => {
  const paths = [
    ["/about-shutter-2000-roller-doors", "/about"],
    ["/contact-roller-door-repair-and-services", "/contact"],
    ["/roller-door-projects", "/projects"],
    ["/roller-doors-in-sri-lanka", "/products/roller-doors"],
    ["/roller-shutters-in-sri-lanka", "/products/roller-shutters"],
    ["/gates-in-sri-lanka", "/products/gates"],
    ["/fire-resistance-roller-shutters-in-sri-lanka", "/products/fire-resistant-shutters"],
    ["/retractable-gates-in-sri-lanka", "/products/retractable-gates"],
    ["/door-accessories-in-sri-lanka", "/products/door-accessories"],
    ["/roller-door-access-with-smart-mobile-app", "/services/smart-mobile-access"],
    ["/roller-door-repair-and-services-in-sri-lanka", "/services/door-repair-and-services"],
    ["/door-branding-in-sri-lanka", "/services/door-branding"],
  ];
  for (const [source, destination] of paths) {
    const response = await request.get(source, { maxRedirects: 0 });
    expect(response.status(), source).toBe(308);
    expect(response.headers().location).toBe(destination);
  }
});
