import type { MetadataRoute } from "next";
import { indexableOrigin } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return indexableOrigin ? {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", indexableOrigin).href,
  } : { rules: { userAgent: "*", disallow: "/" } };
}
