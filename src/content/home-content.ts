import { products, services, type ProductSlug } from "./site-navigation";
import type { SiteImage } from "./media";

type ProductCard = {
  title?: string;
  description?: string;
  image?: SiteImage;
};

export const hero: {
  eyebrow: string;
  titleLines: readonly [string, string];
  description: string;
  image: SiteImage;
} = {
  eyebrow: "Shutter 2000 Plus",
  titleLines: ["The ultimate", "roller door experts."],
  description: "Explore roller doors, roller shutters, gates, and door accessories for homes and businesses.",
  image: {
    src: "/images/norfolk-homepage-hero.png",
    alt: "Modern house at dusk with a lit entrance and a dark roller garage door",
  },
};

export const companyNotice = {
  text: "Sinhala company-name notice pending",
  language: "en",
};

const serviceImages: Partial<Record<(typeof services)[number]["id"], SiteImage>> = {};

export const homeServices = services.map((service) => ({
  ...service,
  description: service.summary,
  image: serviceImages[service.id],
}));

const productDetails: Partial<Record<ProductSlug, ProductCard>> = {
  "roller-shutters": { title: "Roller Shutter Door" },
  "fire-resistant-shutters": { title: "Fire Resistance Roller Shutter" },
  "retractable-gates": { title: "Retractable Door" },
};

export const homeProducts = products.map((product) => ({
  ...product,
  ...productDetails[product.id],
}));

export const partnerLogos: readonly { id: string; image?: SiteImage }[] = Array.from(
  { length: 21 },
  (_, index) => ({ id: "partner-" + (index + 1) }),
);
