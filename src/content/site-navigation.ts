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
  { id: "roller-doors", title: "Roller Doors" },
  { id: "roller-shutters", title: "Roller Shutters" },
  { id: "gates", title: "Gates" },
  { id: "fire-resistant-shutters", title: "Fire Resistance Roller Shutters" },
  { id: "retractable-gates", title: "Retractable Gates" },
  { id: "door-accessories", title: "Door Accessories" },
] as const;
