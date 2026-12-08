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
    photos: [{
      caption: "Roller shutter at One Galle Face",
      image: {
        src: "/images/site-integration/projects/one-galle-face/cover.jpg",
        alt: "A branded roller shutter at One Galle Face.",
      },
    }],
  },
  "residential-roller-door": {
    title: "Residential installation", category: "residential", work: "Roller shutter door", squareCover: true,
    photos: [{
      caption: "Residential roller shutter and gate",
      image: {
        src: "/images/site-integration/projects/residential-roller-door/cover.jpg",
        alt: "A residential roller shutter beside a matching metal entrance gate.",
      },
    }],
  },
  "new-manning-market": {
    title: "New Manning Market", category: "commercial", work: "Roller shutter door", squareCover: true,
    location: "Peliyagoda",
    photos: [{
      caption: "Roller shutters at New Manning Market",
      image: {
        src: "/images/site-integration/projects/new-manning-market/cover.jpg",
        alt: "Roller shutters installed along the New Manning Market building.",
      },
    }],
  },
  "cinnamon-life": {
    title: "Cinnamon Life", category: "commercial", work: "Roller shutter door",
    photos: [
      {
        caption: "Cinnamon Life main gate project",
        image: {
          src: "/images/site-integration/projects/cinnamon-life/cover.jpg",
          alt: "Work in progress at the Cinnamon Life main gate project.",
        },
      },
      {
        caption: "Cinnamon Life construction view",
        image: {
          src: "/images/site-integration/projects/cinnamon-life/detail-1.jpg",
          alt: "Roller shutter work at Cinnamon Life.",
        },
      },
    ],
  },
  softlogic: {
    title: "Softlogic", category: "commercial", work: "Retractable gate",
    photos: [
      {
        caption: "Softlogic mall security grille",
        image: {
          src: "/images/site-integration/projects/softlogic/cover.jpg",
          alt: "A retractable security gate inside a Softlogic retail location.",
        },
      },
      {
        caption: "Softlogic retail entrance security grille",
        image: {
          src: "/images/site-integration/products/retractable-gates/retractable-1.jpg",
          alt: "A black folding security grille beside a shopping mall escalator.",
        },
      },
      {
        caption: "Softlogic retractable gate",
        image: {
          src: "/images/site-integration/products/retractable-gates/retractable-2.jpg",
          alt: "A folding metal security grille extended across a commercial entrance.",
        },
      },
    ],
  },
  "pitakotte-repair": {
    title: "Pitakotte shutter repair", category: "repairs", work: "Roller shutter repair and repainting", squareCover: true,
    photos: [
      {
        caption: "Completed exterior shutter at Pitakotte",
        image: {
          src: "/images/site-integration/projects/pitakotte-repair/exterior.jpg",
          alt: "The completed exterior roller shutter after repair at Pitakotte.",
        },
      },
      {
        caption: "Completed interior shutter at Pitakotte",
        image: {
          src: "/images/site-integration/projects/pitakotte-repair/interior.jpg",
          alt: "The completed interior roller shutter after repair at Pitakotte.",
        },
      },
    ],
  },
} satisfies Record<string, Omit<Project, "id">>;

export const projects: readonly Project[] = Object.entries(projectRecords).map(([id, project]) => ({ id, ...project }));

const featuredOrder = [
  "one-galle-face", "new-manning-market", "cinnamon-life", "commercial", "residential-roller-door", "softlogic",
] as const;

export const featuredProjects: readonly { id: string; title: string; work: string; image?: SiteImage }[] =
  featuredOrder.map((id) => {
    if (id === "commercial") return {
      id,
      title: "Commercial projects",
      work: "Roller shutters",
      image: {
        src: "/images/site-integration/projects/commercial/cover.jpg",
        alt: "Commercial roller shutters installed along a building exterior.",
      },
    };

    const { title, work, photos }: Omit<Project, "id"> = projectRecords[id];
    return { id, title, work, image: photos[0].image };
  });

export const projectPortfolio = {
  title: "Projects",
  summary: "Selected roller door, shutter, and gate work for homes and businesses.",
  quote: { title: "Planning a similar project?", label: "Get a quote" },
};
