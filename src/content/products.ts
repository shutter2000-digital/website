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
  options: readonly [ProductOption, ...ProductOption[]];
};

function photoPlaceholders(caption: string, count: number): GalleryPhotos {
  return [{ caption }, ...Array.from({ length: count - 1 }, () => ({ caption }))];
}

const productDetails: Record<ProductSlug, ProductDetail> = {
  "roller-doors": {
    summary: "Custom roller doors for homes, businesses, and industrial spaces.",
    options: [
      {
        title: "Coloured roller doors",
        description: "Ask about a coloured finish to suit your garage or building exterior.",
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
    summary: "Steel and see-through roller shutters for shopfronts, storage, and other openings.",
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
    summary: "Gate options for pedestrian entrances, driveways, and vehicle access points.",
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
    summary: "Shutter options for openings with fire safety requirements.",
    options: [
      {
        title: "Fire-resistant shutters",
        description: "Discuss the opening and the site's fire safety requirements when enquiring about a shutter for a shopping mall, warehouse, factory, or hospital.",
        photos: [{ caption: "Shutter installation in progress" }, { caption: "Installed fire-resistant shutter" }],
      },
    ],
  },
  "retractable-gates": {
    summary: "Folding grille options for offices, shopping malls, and other commercial properties.",
    options: [
      {
        title: "Retractable security gates",
        description: "Check the space needed for a folding grille to retract to one side and extend across the entrance.",
        photos: [{ caption: "Retractable grille at a commercial entrance" }, { caption: "Retractable grille detail" }],
      },
    ],
  },
  "door-accessories": {
    summary: "Hardware for securing, operating, and fitting doors and shutters.",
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
