export const services = [
  {
    id: "smart-mobile-access",
    title: "Easy Access with Smart Mobile App",
    href: "/services/smart-mobile-access",
    summary: "Open, close, and check a compatible roller door or gate from your phone.",
  },
  {
    id: "door-repair-and-services",
    title: "Door Repair and Services",
    href: "/services/door-repair-and-services",
    summary: "Get help with a faulty roller door or arrange routine servicing.",
  },
  {
    id: "door-branding",
    title: "Door Branding",
    href: "/services/door-branding",
    summary: "Show your business name, logo, or promotional graphics on your roller shutter.",
  },
] as const;

export type ServiceSlug = (typeof services)[number]["id"];

export const products = [
  { id: "roller-doors", title: "Roller Doors", href: "/products/roller-doors" },
  { id: "roller-shutters", title: "Roller Shutters", href: "/products/roller-shutters" },
  { id: "gates", title: "Gates", href: "/products/gates" },
  { id: "fire-resistant-shutters", title: "Fire Resistance Roller Shutters", href: "/products/fire-resistant-shutters" },
  { id: "retractable-gates", title: "Retractable Gates", href: "/products/retractable-gates" },
  { id: "door-accessories", title: "Door Accessories", href: "/products/door-accessories" },
] as const;

export type ProductSlug = (typeof products)[number]["id"];
