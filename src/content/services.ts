import type { GalleryPhotos } from "./media";
import { services, type ServiceSlug } from "./site-navigation";

type ServiceDetail = {
  heading: string;
  description: string;
  action: { type: "contact" | "repair"; label: string };
  photos: GalleryPhotos;
  topics?: { title: string; items: readonly { title: string; description: string }[] };
  enquiry: { title: string; label: string };
};

const serviceDetails: Partial<Record<ServiceSlug, ServiceDetail>> = {
  "smart-mobile-access": {
    heading: "Control your door from your phone",
    description: "Have your door type and opener model ready when you enquire. We can check compatibility and explain what your setup needs.",
    action: { type: "contact", label: "Ask about compatibility" },
    photos: [{ caption: "Smart access app and controller" }],
    topics: {
      title: "What you can do with the app",
      items: [
        { title: "Operate and monitor", description: "Open or close a compatible door and check its current status." },
        { title: "Share access", description: "Ask whether access sharing and activity history are available for your setup." },
        { title: "Manage multiple doors", description: "Ask which doors and gates can be controlled from one app." },
      ],
    },
    enquiry: { title: "Ready to add smart access?", label: "Get a smart access quote" },
  },
  "door-repair-and-services": {
    heading: "Get your roller door working again",
    description: "Tell the service team what type of door you have, where it is installed, and what happens when you try to open or close it.",
    action: { type: "repair", label: "Call for repairs" },
    photos: [{ caption: "Shutter 2000 service van" }],
    topics: {
      title: "How we can help",
      items: [
        { title: "Door repair", description: "Report a fault with your roller door or its operation." },
        { title: "Routine servicing", description: "Ask how often your door should be serviced for its condition and use." },
        { title: "After-sales support", description: "Get help with a door already installed by Shutter 2000 Plus." },
      ],
    },
    enquiry: { title: "Need a repair or service?", label: "Contact the service team" },
  },
};

export function findService(slug: string) {
  const service = services.find(({ id }) => id === slug);
  const detail = service && serviceDetails[service.id];
  return service && detail ? { ...service, ...detail } : undefined;
}
