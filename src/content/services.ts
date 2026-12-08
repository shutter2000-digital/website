import type { QuoteBannerCopy } from "./company-content";
import type { GalleryPhotos, SiteImage } from "./media";
import { services, type ServiceSlug } from "./site-navigation";

type ServiceDetail = {
  heading: string;
  headingImage: string;
  description: string;
  action: { type: "contact" | "repair"; label: string } | { type: "samples"; label: string; heading: string };
  media: { type: "image"; image: SiteImage; caption: string } | { type: "gallery"; photos: GalleryPhotos };
  topics?: { title: string; items: readonly { title: string; description: string }[] };
  enquiry: QuoteBannerCopy;
};

const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  "smart-mobile-access": {
    heading: "Control your door from your phone",
    headingImage: "/images/headings/smart-mobile-access-phone.webp",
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
    enquiry: {
      eyebrow: "Smart access enquiries",
      title: "Ready to add",
      titleEmphasis: "smart access?",
      description: "Have your door or gate type and opener model handy. Tell us whether you want to operate it from your phone, check its status, or both, so we can discuss compatibility.",
      label: "Get a smart access quote",
    },
  },
  "door-repair-and-services": {
    heading: "Get your roller door working again",
    headingImage: "/images/headings/door-repair-and-services-tools.webp",
    description: "Request servicing or repairs for a garage door. Tell the service team the type of door, its location, and what happens when you try to open or close it.",
    action: { type: "repair", label: "Call for repairs" },
    media: {
      type: "gallery",
      photos: [{
        caption: "Illustrative garage door mechanism",
        image: { src: "/images/services/roller-door-mechanism.webp", alt: "Close-up of the torsion spring, steel shaft and mounting bracket above a garage door" },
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
    enquiry: {
      eyebrow: "Repairs and servicing",
      title: "Need a repair",
      titleEmphasis: "or service?",
      description: "Tell us where the door is installed and whether you need routine servicing or help with a fault. If there’s a fault, describe what happens when you try to open or close the door.",
      label: "Contact the service team",
    },
  },
  "door-branding": {
    heading: "Put your brand on your shutter",
    headingImage: "/images/headings/door-branding.webp",
    description: "Add graphics for your business, products, or services to a shop or office shutter so they remain visible when it is closed. Share the shutter’s approximate size, a photo, and the artwork or wording you want to display.",
    action: { type: "samples", label: "View branding samples", heading: "Door branding samples" },
    media: {
      type: "gallery",
      photos: [
        {
          caption: "Multi-brand shutter graphics",
          image: { src: "/images/services/multi-brand-shutter.webp", alt: "Red and white roller shutter with three company logos" },
        },
        {
          caption: "Archived promotional storefront graphics",
          image: { src: "/images/services/promotional-shutter.webp", alt: "Blue and red roller shutter with an archived Shutter 2000 promotion" },
        },
      ],
    },
    enquiry: {
      eyebrow: "Door branding enquiries",
      title: "Planning your",
      titleEmphasis: "door branding?",
      description: "Have the shutter’s approximate dimensions and a photo ready. Tell us what you want it to display and whether you already have artwork or wording in mind.",
      label: "Get a branding quote",
    },
  },
};

export function findService(slug: string) {
  const service = services.find(({ id }) => id === slug);
  return service && { ...service, ...serviceDetails[service.id] };
}
