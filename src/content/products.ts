import type { QuoteBannerCopy } from "./company-content";
import type { GalleryPhotos } from "./media";
import { products, type ProductSlug } from "./site-navigation";

type ProductOption = {
  title: string;
  description: string;
  points?: readonly string[];
  photos: GalleryPhotos;
};

type ProductDetail = {
  summary: string;
  headingImage?: string;
  quote: QuoteBannerCopy;
  options: readonly [ProductOption, ...ProductOption[]];
};

function photoPlaceholders(caption: string, count: number): GalleryPhotos {
  return [{ caption }, ...Array.from({ length: count - 1 }, () => ({ caption }))];
}

const productDetails: Record<ProductSlug, ProductDetail> = {
  "roller-doors": {
    quote: {
      eyebrow: "Roller door enquiries",
      title: "Find a roller door",
      titleEmphasis: "for your opening",
      description: "Share the approximate width and height of the opening and how often you use it. Tell us if you have a finish in mind or would prefer manual or remote operation.",
      label: "Get a roller door quote",
    },
    summary: "Roller doors made to fit residential, commercial, and industrial openings. The catalogue includes coloured and wood finishes, see-through polycarbonate, and high-speed doors.",
    options: [
      {
        title: "Coloured roller doors",
        description: "Choose a coloured finish to suit a garage or building exterior and ask about manual, remote, or compatible mobile operation.",
        points: ["Manual or remote operation", "Sizing for your opening"],
        photos: photoPlaceholders("Coloured roller door installation", 8),
      },
      {
        title: "Wood-finished roller doors",
        description: "Ask about wood-look finishes that complement timber features on the building.",
        photos: photoPlaceholders("Wood-finished roller door installation", 4),
      },
      {
        title: "Polycarbonate doors",
        description: "Ask about see-through panels for spaces and displays that need to stay visible behind a closed door.",
        photos: photoPlaceholders("Polycarbonate door installation", 4),
      },
      {
        title: "High-speed doors",
        description: "Discuss opening speed and traffic flow for spaces where people or goods move through frequently.",
        photos: photoPlaceholders("High-speed door installation", 4),
      },
    ],
  },
  "roller-shutters": {
    quote: {
      eyebrow: "Roller shutter enquiries",
      title: "Choose a shutter",
      titleEmphasis: "for your premises",
      description: "Tell us what the shutter will cover and whether you need visibility when it’s closed. Approximate opening dimensions help us discuss solid steel and see-through options.",
      label: "Get a shutter quote",
    },
    summary: "Solid steel and see-through polycarbonate roller shutters for shopfronts, storage units, warehouses, and residential properties.",
    options: [
      {
        title: "Steel roller shutters",
        description: "Discuss solid steel shutters for shopfronts, warehouses, or storage spaces.",
        points: ["Manual or motorised operation", "Smart access on compatible setups"],
        photos: photoPlaceholders("Steel roller shutter installation", 3),
      },
      {
        title: "Polycarbonate roller shutters",
        description: "Ask about see-through shutters if shop displays need to remain visible after closing.",
        photos: [{ caption: "See-through roller shutter" }],
      },
    ],
  },
  gates: {
    quote: {
      eyebrow: "Gate enquiries",
      title: "Plan a gate",
      titleEmphasis: "for your entrance",
      description: "Tell us who uses the entrance, how wide it is, and how much room the gate has to open. Those details help us discuss pedestrian, barrier, swing, or sliding options.",
      label: "Get a gate quote",
    },
    summary: "Custom gates for residential, commercial, industrial, and government properties. The range includes pedestrian wicket gates, vehicle barriers, and swing and sliding gates.",
    options: [
      {
        title: "Wicket gates",
        description: "Consider a separate entrance for people arriving on foot.",
        photos: photoPlaceholders("Wicket gate installation", 24),
      },
      {
        title: "Barrier gates",
        description: "Ask about a lifting-arm barrier for vehicle access at an entry or exit.",
        photos: [{ caption: "Vehicle barrier gate" }],
      },
      {
        title: "Swing gates",
        description: "Allow room for hinged gate leaves to travel across the entrance.",
        photos: [{ caption: "Swing gate installation" }],
      },
      {
        title: "Sliding gates",
        description: "Check the side clearance available for a gate to move along the entrance.",
        photos: [{ caption: "Sliding gate installation" }],
      },
    ],
  },
  "fire-resistant-shutters": {
    quote: {
      eyebrow: "Fire-resistant shutter enquiries",
      title: "Discuss your",
      titleEmphasis: "shutter requirements",
      description: "Share the opening dimensions, the building type, and any fire-safety specifications from your project team so we can discuss what needs to be confirmed before quoting.",
      label: "Ask about fire shutters",
    },
    summary: "The archived catalogue lists fire-resistant shutter options for openings in shopping malls, warehouses, factories, and hospitals.",
    options: [
      {
        title: "Fire-resistant shutters",
        description: "Discuss the opening and the site's fire safety requirements when enquiring about a shutter for a shopping mall, warehouse, factory, or hospital.",
        photos: [{ caption: "Shutter installation in progress" }, { caption: "Installed fire-resistant shutter" }],
      },
    ],
  },
  "retractable-gates": {
    quote: {
      eyebrow: "Retractable gate enquiries",
      title: "Make room for",
      titleEmphasis: "a retractable gate",
      description: "Tell us the width of the opening and how much space is available to the side when the gate folds back. Let us know if it needs to clear a doorway or display.",
      label: "Get a retractable gate quote",
    },
    summary: "Space-saving folding metal grilles for offices, shopping malls, and other commercial properties.",
    options: [
      {
        title: "Retractable security gates",
        description: "Check the space needed for a folding grille to retract to one side and extend across the entrance.",
        photos: [{ caption: "Retractable grille at a commercial entrance" }, { caption: "Retractable grille detail" }],
      },
    ],
  },
  "door-accessories": {
    quote: {
      eyebrow: "Door hardware enquiries",
      title: "Find a fitting",
      titleEmphasis: "for your door",
      description: "Let us know whether you need a lock, latch, handle, spring, or another fitting. If you’re replacing a part, have the door model or a photo of the existing fitting handy.",
      label: "Ask about door hardware",
    },
    summary: "Door and window hardware in a range of materials and finishes. The archived catalogue describes locally manufactured fittings and products distributed through Shanthi Plastic (Pvt) Ltd.",
    headingImage: "/images/headings/door-accessories-hardware.webp",
    options: [
      {
        title: "Locks and latches",
        description: "Match the lock or latch to the way the door or shutter closes.",
        photos: [{ caption: "Keyed lock examples" }, { caption: "Latch and catch examples" }, { caption: "Shutter lock hardware" }],
      },
      {
        title: "Operating hardware",
        description: "Share your existing door or shutter type when asking about manual operating hardware.",
        photos: [{ caption: "Manual operating handle" }, { caption: "Roller door assembly" }],
      },
      {
        title: "Springs and fittings",
        description: "Use the door model or details of the existing part to check which replacement hardware fits.",
        photos: [{ caption: "Spring examples" }, { caption: "Round mounting fitting" }],
      },
    ],
  },
};

export const productPreviewNote = "Product availability and specifications are pending verification.";

export function findProduct(slug: string) {
  const product = products.find(({ id }) => id === slug);
  return product && { ...product, ...productDetails[product.id] };
}
