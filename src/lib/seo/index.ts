import type { Metadata } from "next";
import { hero } from "@/content/home-content";
import footer from "@/content/site-footer.json";
import { products, services } from "@/content/site-navigation";
import { getIndexableOrigin } from "./config";

type SitePath = `/${string}`;

export const indexableOrigin = getIndexableOrigin();
export const noIndex = { index: false, follow: false } satisfies Metadata["robots"];

export const sitePaths = {
  home: "/",
  about: "/about",
  projects: "/projects",
  testimonials: "/testimonials",
  contact: "/contact",
} as const;

export const indexablePaths = [
  ...Object.values(sitePaths),
  ...products.map(({ href }) => href),
  ...services.map(({ href }) => href),
];

export const siteMetadata: Metadata = {
  title: { default: footer.brand, template: `%s | ${footer.brand}` },
  description: footer.description,
  metadataBase: indexableOrigin,
  robots: indexableOrigin ? undefined : noIndex,
};

export function pageMetadata({ path, title, description, image = hero.image }: {
  path: SitePath;
  title: string;
  description: string;
  image?: { src: string; alt?: string };
}): Metadata {
  const fullTitle = `${title} | ${footer.brand}`;
  const metadata: Metadata = { title: { absolute: fullTitle }, description };
  if (!indexableOrigin) return metadata;

  const socialImage = { url: image.src, alt: image.alt };
  return {
    ...metadata,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_LK",
      siteName: footer.brand,
      url: path,
      title: fullTitle,
      description,
      images: [socialImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [socialImage] },
  };
}
