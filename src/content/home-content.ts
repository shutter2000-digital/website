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
  image?: SiteImage;
} = {
  eyebrow: "Shutter 2000 Plus",
  titleLines: ["The ultimate", "roller door experts."],
  description: "Explore roller doors, roller shutters, gates, and door accessories for homes and businesses.",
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

export const testimonials: readonly { id: string; name?: string; quote?: string; image?: SiteImage }[] = Array.from(
  { length: 6 },
  (_, index) => ({ id: `testimonial-${index + 1}` }),
);

export const partnerLogos: readonly { id: string; placeholder: string; image?: SiteImage }[] = Array.from(
  { length: 22 },
  (_, index) => ({ id: `partner-${index + 1}`, placeholder: index === 21 ? "Empty slot" : "Partner logo" }),
);
