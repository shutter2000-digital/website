import { products, services } from "./site-navigation";

export type HomeImage = {
  src: string;
  alt: string;
};

type HomeCard = {
  id: string;
  title: string;
  description?: string;
  image?: HomeImage;
};

export const hero: {
  title: string;
  paragraphs: readonly string[];
  image?: HomeImage;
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

export const companyStatistics: readonly { label: string; value?: string }[] = [
  { label: "Projects completed" },
  { label: "Years of experience" },
  { label: "Satisfied clients" },
  { label: "Workers employed" },
];

const serviceDetails: Record<(typeof services)[number]["id"], Pick<HomeCard, "description" | "image">> = {
  "smart-mobile-access": { description: "Open, close, and check a compatible roller door or gate from your phone." },
  "door-repair-and-services": { description: "Get help with a faulty roller door or arrange routine servicing." },
  "door-branding": { description: "Show your business name, logo, or promotional graphics on your roller shutter." },
};

export const homeServices: readonly HomeCard[] = services.map((service) => ({
  ...service,
  ...serviceDetails[service.id],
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
