import type { GalleryPhotos, SiteImage } from "./media";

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

const featuredOrder = [
  "one-galle-face", "new-manning-market", "cinnamon-life", "commercial", "residential-roller-door", "softlogic",
] as const;

export const featuredProjects: readonly { id: string; title: string; work: string; image?: SiteImage }[] =
  featuredOrder.map((id) => {
    if (id === "commercial") return { id, title: "Commercial projects", work: "Roller shutters" };

    const { title, work, photos }: Omit<Project, "id"> = projectRecords[id];
    return { id, title, work, image: photos[0].image };
  });

export const projectPortfolio = {
  title: "Projects",
  summary: "Selected roller door, shutter, and gate work for homes and businesses.",
  quote: { title: "Planning a similar project?", label: "Get a quote" },
};
