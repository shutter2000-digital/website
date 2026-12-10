import type { NextConfig } from "next";

const legacyRoutes = [
  ["/about-shutter-2000-roller-doors", "/about"],
  ["/contact-roller-door-repair-and-services", "/contact"],
  ["/roller-door-projects", "/projects"],
  ["/roller-doors-in-sri-lanka", "/products/roller-doors"],
  ["/roller-shutters-in-sri-lanka", "/products/roller-shutters"],
  ["/gates-in-sri-lanka", "/products/gates"],
  ["/fire-resistance-roller-shutters-in-sri-lanka", "/products/fire-resistant-shutters"],
  ["/retractable-gates-in-sri-lanka", "/products/retractable-gates"],
  ["/door-accessories-in-sri-lanka", "/products/door-accessories"],
  ["/roller-door-access-with-smart-mobile-app", "/services/smart-mobile-access"],
  ["/roller-door-repair-and-services-in-sri-lanka", "/services/door-repair-and-services"],
  ["/door-branding-in-sri-lanka", "/services/door-branding"],
] as const;

const config: NextConfig = {
  async redirects() {
    return legacyRoutes.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default config;
