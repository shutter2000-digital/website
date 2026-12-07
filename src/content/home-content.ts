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
  description: "Shutter 2000 Plus manufactures and supplies roller doors, shutters, gates, and door accessories for homes, businesses, and industrial sites.",
  image: {
    src: "/images/norfolk-homepage-hero.png",
    alt: "Modern house at dusk with a lit entrance and a dark roller garage door",
  },
};

export const companyNotice = {
  text: "Sinhala company-name notice pending",
  language: "en",
};

export const directoryIntroductions = {
  services: "Explore smart access for your door or gate, arrange repairs and servicing, or use your shop shutter to display your branding.",
  products: "Browse custom roller doors and shutters, automatic and retractable gates, and the hardware used to operate and secure them.",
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

export const partnerLogos: readonly SiteImage[] = [
  { src: "/images/partners/havelock-city-mall.png", alt: "Havelock City Mall" },
  { src: "/images/partners/one-galle-face-mall.png", alt: "One Galle Face Mall" },
  { src: "/images/partners/softlogic-glomark.png", alt: "Softlogic Glomark" },
  { src: "/images/partners/watercare-technologies.png", alt: "Watercare Technologies" },
  { src: "/images/partners/sri-dalada-maligawa.png", alt: "Sri Dalada Maligawa" },
  { src: "/images/partners/access-engineering.png", alt: "Access Engineering" },
  { src: "/images/partners/cinnamon-life.png", alt: "Cinnamon Life at City of Dreams Sri Lanka" },
  { src: "/images/partners/movenpick-hotel-colombo.png", alt: "Mövenpick Hotel Colombo" },
  { src: "/images/partners/shangri-la-colombo.png", alt: "Shangri-La Colombo" },
  { src: "/images/partners/george-steuart-teas.png", alt: "George Steuart Teas" },
  { src: "/images/partners/abans-group.png", alt: "Abans Group" },
  { src: "/images/partners/tudawe-brothers.png", alt: "Tudawe Brothers" },
  { src: "/images/partners/lake-gregory.png", alt: "Lake Gregory" },
  { src: "/images/partners/olympia-engineering.png", alt: "Olympia Engineering" },
  { src: "/images/partners/wasana-cake-shop.png", alt: "Wasana Cake Shop" },
  { src: "/images/partners/liberty-plaza.png", alt: "Liberty Plaza" },
  { src: "/images/partners/shanthi-plastic.png", alt: "Shanthi Plastic" },
  { src: "/images/partners/colombo-city-centre.png", alt: "Colombo City Centre" },
  { src: "/images/partners/ceylon-electricity-board.png", alt: "Ceylon Electricity Board" },
  { src: "/images/partners/ginigathena-market.png", alt: "Ginigathena Market" },
  { src: "/images/partners/peliyagoda-manning-market.png", alt: "Peliyagoda Manning Market" },
];
