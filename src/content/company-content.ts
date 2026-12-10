export const companyLogo = {
  src: "/brand/shutter-2000-plus.png",
  alt: "Shutter 2000 Plus",
  width: 300,
  height: 68,
};

export const companyStatistics = [
  { label: "Projects completed", value: 13691 },
  { label: "Years of experience", value: 25 },
  { label: "Satisfied clients", value: 3725 },
  { label: "Workers employed", value: 63 },
] as const;

export const aboutCompany = {
  summary: "Shutter 2000 Plus manufactures roller doors and shutters in Sri Lanka.",
  introductionLines: [
    "Shutter 2000 Plus makes roller doors and shutters for residential, commercial, and industrial openings,",
    "from home garages to warehouses. Its catalogue includes different sizes, styles, and materials.",
    "The archived company profile identifies Shanthi Plastic (Pvt) Ltd,",
    "established in 1982, as its parent company.",
  ],
  archivedNameNotice: "අප ව්‍යාපාර කටයුතු සිදු කරනු ලබන්නේ ශටර් 2000 ප්ලස් (පුද්ගලික ) සමාගම - SHUTTER 2000 PLUS (PVT) LTD යන නාමයෙන් පමණක් බවත්, සමාන නාමයන්ගෙන් පවත්වාගෙන යන අනෙකුත් ව්‍යාපාර සමග අපගේ කිසිදු නෛතික සම්බන්ධතාවයක් නොමැති අතර අප වගකියනු ලබන්නේ SHUTTER 2000 PLUS (PVT) LTD  යන නාමය යටතේ සිදු කරනු ලබන ව්‍යාපාර කටයුතු සදහා පමණක් බව මෙයින් දන්වා සිටිමු.",
  sections: [
    { title: "Vision", text: "To lead in reliable and innovative roller door solutions by prioritising quality, security, and customer satisfaction, and building lasting relationships through integrity and professional service." },
    { title: "Mission", text: "To deliver careful workmanship and use high-quality materials while focusing on customers’ needs." },
    { title: "What sets us apart?", text: "The archived profile describes remote-controlled doors, nylon edge beading for smoother travel, manual operation during power cuts on compatible doors, replacement panels, and after-sales support." },
    { title: "Australian Technology", text: "The archived company profile describes roller doors made using Australian technology and powder-coated zinc-aluminium panels sourced from Australia and Taiwan." },
  ],
} as const;

export type QuoteBannerCopy = {
  eyebrow: string;
  title: string;
  titleEmphasis: string;
  description: string;
  label: string;
};

export const companyQuote: QuoteBannerCopy = {
  eyebrow: "Begin your project",
  title: "Let’s bring your plans to life",
  titleEmphasis: "together.",
  description: "Tell us about your home, commercial build, or development. We’ll walk you through the roller door, shutter, and gate options, help you choose what suits your space, and provide a clear quote.",
  label: "Contact us",
};
