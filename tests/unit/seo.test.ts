import { describe, expect, it } from "vitest";
import { getIndexableOrigin } from "@/lib/seo/config";

const publicBuild = {
  NODE_ENV: "production",
  WEBSITE_INDEXABLE: "true",
  WEBSITE_CANONICAL_ORIGIN: "https://www.example.com",
};

describe("SEO publication settings", () => {
  it("requires an explicit production opt-in", () => {
    expect(getIndexableOrigin({})).toBeUndefined();
    expect(getIndexableOrigin({ ...publicBuild, NODE_ENV: "development" })).toBeUndefined();
    expect(getIndexableOrigin({ ...publicBuild, WEBSITE_INDEXABLE: "false" })).toBeUndefined();
    expect(getIndexableOrigin(publicBuild)?.href).toBe("https://www.example.com/");
    expect(getIndexableOrigin({ NODE_ENV: "production", WEBSITE_INDEXABLE: "true" })?.href)
      .toBe("https://www.shutter2000.com/");
  });

  it.each([
    "",
    "http://www.example.com",
    "https://localhost",
    "https://preview.localhost",
    "https://127.0.0.1",
    "https://[::1]",
    "https://www.example.com:3000",
    "https://www.example.com/path",
    "https://www.example.com/?source=preview",
    "https://www.example.com/#contact",
    "https://user@example.com",
    "https://www..example.com",
  ])("keeps an invalid origin in preview mode (%s)", (origin) => {
    expect(getIndexableOrigin({ ...publicBuild, WEBSITE_CANONICAL_ORIGIN: origin })).toBeUndefined();
  });
});
