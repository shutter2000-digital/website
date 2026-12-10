import type { MetadataRoute } from "next";
import { notFound } from "next/navigation";
import { indexableOrigin, indexablePaths } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexableOrigin) notFound();

  return indexablePaths.map((path) => ({ url: new URL(path, indexableOrigin).href }));
}
