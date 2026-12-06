import { products, services } from "./site-navigation";
import type { SiteImage } from "./media";

type HomeCard = {
  id: string;
  title: string;
  description?: string;
  image?: SiteImage;
  href?: string;
};

export const hero: {
  title: string;
  paragraphs: readonly string[];
  image?: SiteImage;
} = {
  title: "The ultimate roller door experts.",
  paragraphs: [
    "Explore roller doors, roller shutters, gates, and door accessories for homes and businesses.",
    "Discover smart access for compatible doors and gates, repair and servicing options, and shutter branding.",
  ],
};

export const companyNotice = {
  text: "Sinhala company-name notice pending",
  language: "en",
};

const serviceImages: Partial<Record<(typeof services)[number]["id"], SiteImage>> = {};

export const homeServices: readonly HomeCard[] = services.map((service) => ({
  ...service,
  description: service.summary,
  image: serviceImages[service.id],
}));

const productDetails: Partial<Record<(typeof products)[number]["id"], Partial<Pick<HomeCard, "title" | "description" | "image">>>> = {
  "roller-shutters": { title: "Roller Shutter Door" },
  "fire-resistant-shutters": { title: "Fire Resistance Roller Shutter" },
  "retractable-gates": { title: "Retractable Door" },
};

export const homeProducts: readonly HomeCard[] = products.map((product) => ({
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
