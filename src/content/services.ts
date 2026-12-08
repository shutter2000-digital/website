import type { GalleryPhotos, SiteImage } from "./media";
import { services, type ServiceSlug } from "./site-navigation";

type ServiceDetail = {
  heading: string;
  headingImage: string;
  description: string;
  action: { type: "contact" | "repair"; label: string } | { type: "samples"; label: string; heading: string };
  media: { type: "image"; image: SiteImage; caption: string } | { type: "gallery"; photos: GalleryPhotos };
  topics?: { title: string; items: readonly { title: string; description: string }[] };
  enquiry: { title: string; label: string };
};

const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  "smart-mobile-access": {
    heading: "Control your door from your phone",
    headingImage: "/images/site-integration/headings/smart-mobile-access.jpg",
    description: "Use a phone to operate or monitor a compatible garage door or motorised gate at a home, office, factory, or warehouse. Have your door type and opener model ready when asking about compatibility.",
    action: { type: "contact", label: "Ask about compatibility" },
    media: {
      type: "image",
      image: {
        src: "/images/smart-mobile-access-control.webp",
        alt: "A phone on a stand shows door controls beside a partially open steel roller door",
      },
      caption: "Illustrative smart access setup",
    },
    topics: {
      title: "What you can do with the app",
      items: [
        { title: "Operate and monitor", description: "Open or close a compatible door and check its current status." },
        { title: "Share access", description: "The archived app documentation describes access for family members or employees, with optional fingerprint, face, password, or PIN protection." },
        { title: "Manage multiple doors", description: "The archived app documentation describes controlling several gates and viewing their activity in one app. It also lists voice commands and Android setup via Bluetooth. Confirm support for your controller and app version." },
      ],
    },
    enquiry: { title: "Ready to add smart access?", label: "Get a smart access quote" },
  },
  "door-repair-and-services": {
    heading: "Get your roller door working again",
    headingImage: "/images/site-integration/headings/door-repair-and-services.jpg",
    description: "Request servicing or repairs for a garage door. Tell the service team the type of door, its location, and what happens when you try to open or close it.",
    action: { type: "repair", label: "Call for repairs" },
    media: {
      type: "gallery",
      photos: [{
        caption: "Shutter 2000 Plus service van",
        image: {
          src: "/images/site-integration/services/service-van.jpg",
          alt: "Shutter 2000 Plus service team van with the company name and service contact number.",
        },
      }],
    },
    topics: {
      title: "How we can help",
      items: [
        { title: "Door repair", description: "Report a fault with your roller door or its operation." },
        { title: "Routine servicing", description: "The archived service page recommends servicing roller doors every 12 months, or sooner when needed. Ask the service team what is appropriate for your door and usage." },
        { title: "After-sales support", description: "Get help with a door already installed by Shutter 2000 Plus." },
      ],
    },
    enquiry: { title: "Need a repair or service?", label: "Contact the service team" },
  },
  "door-branding": {
    heading: "Put your brand on your shutter",
    headingImage: "/images/site-integration/headings/door-branding.jpg",
    description: "Add graphics for your business, products, or services to a shop or office shutter so they remain visible when it is closed. Share the shutter’s approximate size, a photo, and the artwork or wording you want to display.",
    action: { type: "samples", label: "View branding samples", heading: "Door branding samples" },
    media: {
      type: "gallery",
      photos: [
        {
          caption: "Promotional storefront graphics",
          image: {
            src: "/images/site-integration/services/door-branding-sample-1.jpg",
            alt: "A roller shutter carrying a promotional graphic and company contact details.",
          },
        },
        {
          caption: "Multi-brand shutter graphics",
          image: {
            src: "/images/site-integration/services/door-branding-sample-2.jpg",
            alt: "A roller shutter displaying branding for Shutter 2000 Plus and other companies.",
          },
        },
      ],
    },
    enquiry: { title: "Planning your door branding?", label: "Get a branding quote" },
  },
};

export function findService(slug: string) {
  const service = services.find(({ id }) => id === slug);
  return service && { ...service, ...serviceDetails[service.id] };
}
