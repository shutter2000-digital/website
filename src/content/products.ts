import type { GalleryPhoto, GalleryPhotos } from "./media";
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
  options: readonly [ProductOption, ...ProductOption[]];
};

function productPhotos(
  folder: string,
  prefix: string,
  count: number,
  caption: string,
  alt: string,
): GalleryPhotos {
  const photo = (index: number): GalleryPhoto => ({
    caption,
    image: {
      src: `/images/site-integration/products/${folder}/${prefix}-${index}.jpg`,
      alt,
    },
  });

  return [photo(1), ...Array.from({ length: count - 1 }, (_, index) => photo(index + 2))];
}

const productDetails: Record<ProductSlug, ProductDetail> = {
  "roller-doors": {
    summary: "Roller doors made to fit residential, commercial, and industrial openings. The catalogue includes coloured and wood finishes, see-through polycarbonate, and high-speed doors.",
    options: [
      {
        title: "Coloured roller doors",
        description: "Choose a coloured finish to suit a garage or building exterior and ask about manual, remote, or compatible mobile operation.",
        points: ["Manual or remote operation", "Sizing for your opening"],
        photos: productPhotos("roller-doors", "coloured", 8, "Coloured roller door installation", "A coloured roller door fitted across a building entrance."),
      },
      {
        title: "Wood-finished roller doors",
        description: "Ask about wood-look finishes that complement timber features on the building.",
        photos: productPhotos("roller-doors", "wood-finished", 4, "Wood-finished roller door installation", "A roller door with a wood-look finish fitted across a garage entrance."),
      },
      {
        title: "Polycarbonate doors",
        description: "Ask about see-through panels for spaces and displays that need to stay visible behind a closed door.",
        photos: productPhotos("roller-doors", "polycarbonate", 4, "Polycarbonate door installation", "A see-through polycarbonate roller door fitted in an entrance."),
      },
      {
        title: "High-speed doors",
        description: "Discuss opening speed and traffic flow for spaces where people or goods move through frequently.",
        photos: productPhotos("roller-doors", "high-speed", 4, "High-speed door installation", "A high-speed roller door fitted in a commercial opening."),
      },
    ],
  },
  "roller-shutters": {
    summary: "Solid steel and see-through polycarbonate roller shutters for shopfronts, storage units, warehouses, and residential properties.",
    options: [
      {
        title: "Steel roller shutters",
        description: "Discuss solid steel shutters for shopfronts, warehouses, or storage spaces.",
        points: ["Manual or motorised operation", "Smart access on compatible setups"],
        photos: productPhotos("roller-shutters", "shutter", 3, "Steel roller shutter installation", "Steel roller shutters installed across commercial openings."),
      },
      {
        title: "Polycarbonate roller shutters",
        description: "Ask about see-through shutters if shop displays need to remain visible after closing.",
        photos: [{ caption: "See-through roller shutter" }],
      },
    ],
  },
  gates: {
    summary: "Custom gates for residential, commercial, industrial, and government properties. The range includes pedestrian wicket gates, vehicle barriers, and swing and sliding gates.",
    options: [
      {
        title: "Wicket gates",
        description: "Consider a separate entrance for people arriving on foot.",
        photos: productPhotos("gates", "wicket", 24, "Wicket gate installation", "A pedestrian gate with a metal frame."),
      },
      {
        title: "Barrier gates",
        description: "Ask about a lifting-arm barrier for vehicle access at an entry or exit.",
        photos: productPhotos("gates", "barrier", 1, "Vehicle barrier gate", "A lifting-arm vehicle barrier across an entrance."),
      },
      {
        title: "Swing gates",
        description: "Allow room for hinged gate leaves to travel across the entrance.",
        photos: productPhotos("gates", "swing", 1, "Swing gate installation", "A pair of metal swing gates at a driveway entrance."),
      },
      {
        title: "Sliding gates",
        description: "Check the side clearance available for a gate to move along the entrance.",
        photos: productPhotos("gates", "sliding", 1, "Sliding gate installation", "A metal sliding gate set across a paved entrance."),
      },
    ],
  },
  "fire-resistant-shutters": {
    summary: "The archived catalogue lists fire-resistant shutter options for openings in shopping malls, warehouses, factories, and hospitals.",
    headingImage: "/images/site-integration/headings/fire-resistant-shutters.jpg",
    options: [
      {
        title: "Fire-resistant shutters",
        description: "Discuss the opening and the site's fire safety requirements when enquiring about a shutter for a shopping mall, warehouse, factory, or hospital.",
        photos: [
          { caption: "Shutter installation in progress", image: { src: "/images/site-integration/products/fire-resistant-shutters/fire-resistant-1.jpg", alt: "Workers at a commercial shutter installation site." } },
          { caption: "Installed fire-resistant shutter", image: { src: "/images/site-integration/products/fire-resistant-shutters/fire-resistant-2.jpg", alt: "A metal fire-resistant shutter fitted in a concrete opening." } },
        ],
      },
    ],
  },
  "retractable-gates": {
    summary: "Space-saving folding metal grilles for offices, shopping malls, and other commercial properties.",
    options: [
      {
        title: "Retractable security gates",
        description: "Check the space needed for a folding grille to retract to one side and extend across the entrance.",
        photos: [
          { caption: "Retractable grille at a commercial entrance", image: { src: "/images/site-integration/products/retractable-gates/retractable-1.jpg", alt: "A black folding security grille beside a shopping mall escalator." } },
          { caption: "Retractable grille detail", image: { src: "/images/site-integration/products/retractable-gates/retractable-2.jpg", alt: "A folding metal security grille extended across a commercial entrance." } },
        ],
      },
    ],
  },
  "door-accessories": {
    summary: "Door and window hardware in a range of materials and finishes. The archived catalogue describes locally manufactured fittings and products distributed through Shanthi Plastic (Pvt) Ltd.",
    headingImage: "/images/headings/door-accessories-hardware.webp",
    options: [
      {
        title: "Locks and latches",
        description: "Match the lock or latch to the way the door or shutter closes.",
        photos: [
          { caption: "Door locks and keys", image: { src: "/images/site-integration/products/door-accessories/accessory-1.jpg", alt: "Several metal door locks and keys." } },
          { caption: "Shutter latches", image: { src: "/images/site-integration/products/door-accessories/accessory-3.jpg", alt: "Metal latches and catches for doors and shutters." } },
          { caption: "Sliding bolts and latch fittings", image: { src: "/images/site-integration/products/door-accessories/accessory-5.jpg", alt: "A metal sliding bolt and door latch fittings." } },
        ],
      },
      {
        title: "Operating hardware",
        description: "Share your existing door or shutter type when asking about manual operating hardware.",
        photos: [
          { caption: "Manual shutter operating handle", image: { src: "/images/site-integration/products/door-accessories/accessory-4.jpg", alt: "A long manual shutter operating handle." } },
          { caption: "Roller shutter assembly", image: { src: "/images/site-integration/products/door-accessories/accessory-2.jpg", alt: "A roller shutter assembly with its metal curtain and mounting hardware." } },
        ],
      },
      {
        title: "Springs and fittings",
        description: "Use the door model or details of the existing part to check which replacement hardware fits.",
        photos: [
          { caption: "Roller-door tension springs", image: { src: "/images/site-integration/products/door-accessories/accessory-6.jpg", alt: "Three metal tension springs used with roller doors." } },
          { caption: "Round shutter mounting plate", image: { src: "/images/site-integration/products/door-accessories/accessory-7.jpg", alt: "A round metal mounting plate for shutter hardware." } },
        ],
      },
    ],
  },
};

export const productPreviewNote = "Product availability and specifications are pending verification.";

export function findProduct(slug: string) {
  const product = products.find(({ id }) => id === slug);
  return product && { ...product, ...productDetails[product.id] };
}
