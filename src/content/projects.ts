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
  squareCover?: boolean;
  photos: GalleryPhotos;
};

const projectRecords = {
  "one-galle-face": {
    title: "Commercial installation example 1", category: "commercial", work: "Roller shutters",
    photos: [{ caption: "Installation overview" }, { caption: "Shutter detail" }],
  },
  "residential-roller-door": {
    title: "Residential roller door", category: "residential", work: "Home garage installation", squareCover: true,
    photos: [{ caption: "Installation overview" }],
  },
  "new-manning-market": {
    title: "Commercial installation example 2", category: "commercial", work: "Roller shutters", squareCover: true,
    photos: [{ caption: "Installation overview" }],
  },
  "cinnamon-life": {
    title: "Commercial installation example 3", category: "commercial", work: "Roller shutters",
    photos: [{ caption: "Installation overview" }, { caption: "Shutter detail" }],
  },
  softlogic: {
    title: "Retractable gate example", category: "commercial", work: "Retractable gate",
    photos: [{ caption: "Installation overview" }, { caption: "Gate detail" }],
  },
  "pitakotte-repair": {
    title: "Shutter repair example", category: "repairs", work: "Roller shutter repair", squareCover: true,
    photos: [{ caption: "Before repair" }, { caption: "After repair" }],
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
