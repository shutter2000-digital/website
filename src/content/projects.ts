import type { GalleryPhotos } from "./media";

export const projectCategories = {
  all: "All",
  residential: "Residential",
  commercial: "Commercial",
  repairs: "Repairs",
} as const;

export type ProjectFilter = keyof typeof projectCategories;

export type Project = {
  id: string;
  title: string;
  category: Exclude<ProjectFilter, "all">;
  work: string;
  location?: string;
  squareCover?: boolean;
  photos: GalleryPhotos;
};

const projectRecords = {
  "one-galle-face": {
    title: "One Galle Face", category: "commercial", work: "Roller shutter door",
    photos: [{ caption: "Installation overview" }, { caption: "Shutter detail" }],
  },
  "residential-roller-door": {
    title: "Residential installation", category: "residential", work: "Roller shutter door", squareCover: true,
    photos: [{ caption: "Installation overview" }],
  },
  "new-manning-market": {
    title: "New Manning Market", category: "commercial", work: "Roller shutter door", squareCover: true,
    location: "Peliyagoda",
    photos: [{ caption: "Installation overview" }],
  },
  "cinnamon-life": {
    title: "Cinnamon Life", category: "commercial", work: "Roller shutter door",
    photos: [{ caption: "Installation overview" }, { caption: "Shutter detail" }],
  },
  softlogic: {
    title: "Softlogic", category: "commercial", work: "Retractable gate",
    photos: [{ caption: "Installation overview" }, { caption: "Gate detail" }],
  },
  "pitakotte-repair": {
    title: "Pitakotte shutter repair", category: "repairs", work: "Roller shutter repair and repainting", squareCover: true,
    photos: [{ caption: "Completed" }, { caption: "During repair" }],
  },
} satisfies Record<string, Omit<Project, "id">>;

export const projects: readonly Project[] = Object.entries(projectRecords).map(([id, project]) => ({ id, ...project }));

const featuredProjectIllustrations = [
  { id: "one-galle-face", src: "/images/headings/projects.webp", position: "56% center" },
  { id: "new-manning-market", src: "/images/headings/roller-shutters.webp", position: "64% center" },
  { id: "cinnamon-life", src: "/images/headings/contact.webp", position: "70% center" },
] as const;

export const featuredProjects = featuredProjectIllustrations.map(({ id, src, position }) => {
  const { title, work, location, photos }: Omit<Project, "id"> = projectRecords[id];
  const cover = photos[0].image;

  return {
    id, title, work, location,
    image: cover ?? { src, alt: "" },
    imagePosition: cover ? undefined : position,
    isIllustrative: !cover,
  };
});

export const projectPortfolio = {
  title: "Projects",
  summary: "Selected roller door, shutter, and gate work for homes and businesses.",
  quote: {
    eyebrow: "Project enquiries",
    title: "Planning a",
    titleEmphasis: "similar project?",
    description: "Tell us which installation caught your eye and what you’d like to use from it. Share how your space will be used and any differences in the opening or access.",
    label: "Discuss your project",
  },
};
