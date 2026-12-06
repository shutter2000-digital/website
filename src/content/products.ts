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

const productDetails: Partial<Record<ProductSlug, ProductDetail>> = {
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
};

export const productPreviewNote = "Product availability and specifications are pending verification.";

export function findProduct(slug: string) {
  const product = products.find(({ id }) => id === slug);
  const detail = product && productDetails[product.id];
  return product && detail ? { ...product, ...detail } : undefined;
}
