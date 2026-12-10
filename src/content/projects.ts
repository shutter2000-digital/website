import type { GalleryPhoto, SiteImage } from "./media";

type ProjectPhoto = GalleryPhoto & { image: SiteImage };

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
  photos: readonly [ProjectPhoto, ...ProjectPhoto[]];
};

function archivedPhoto(name: string, caption: string, alt: string): ProjectPhoto {
  return { caption, image: { src: `/images/projects/${name}.webp`, alt } };
}

const projectRecords = {
  "one-galle-face": {
    title: "One Galle Face", category: "commercial", work: "Roller shutter door",
    photos: [
      archivedPhoto("one-galle-face-front", "Installation overview", "Front view of the roller shutter with blue light behind it"),
      archivedPhoto("one-galle-face-side", "Shutter detail", "Angled close-up of the shutter slats"),
      archivedPhoto("one-galle-face-shutter", "Storefront shutter", "Closed grille across the storefront"),
      archivedPhoto("one-galle-face-corridor", "Corridor view", "Shutter seen from the adjoining corridor"),
    ],
  },
  "residential-roller-door": {
    title: "Residential installations", category: "residential", work: "Roller doors and gates", squareCover: true,
    photos: [
      archivedPhoto("residential-roller-door", "Arched roller door", "Dark roller door fitted beneath a cream arch"),
      archivedPhoto("residential-door-and-gate", "Matching door and gate", "Two views showing a grey roller door and a matching pedestrian gate"),
      archivedPhoto("residential-beige-shutter", "Beige roller door", "Closed beige roller door beneath a shallow canopy"),
      archivedPhoto("residential-two-tone-shutter", "Two-tone roller door", "Beige and dark roller door between two columns"),
    ],
  },
  "new-manning-market": {
    title: "New Manning Market", category: "commercial", work: "Roller shutter door", squareCover: true,
    location: "Peliyagoda",
    photos: [archivedPhoto("new-manning-market", "Installation overview", "Row of closed beige shutters at New Manning Market")],
  },
  "cinnamon-life": {
    title: "Cinnamon Life", category: "commercial", work: "Roller shutter door",
    photos: [
      archivedPhoto("cinnamon-life-shutter", "Shutter detail", "Closed grey shutter at the Cinnamon Life site"),
      archivedPhoto("cinnamon-life-site", "Site overview", "Cinnamon Life exterior during construction"),
      archivedPhoto("cinnamon-life-installation", "Installation work", "Crew working beside a shutter opening and scaffolding"),
      archivedPhoto("cinnamon-life-entrance", "Construction site entrance", "Marked main gate at the Cinnamon Life construction site"),
    ],
  },
  softlogic: {
    title: "Softlogic", category: "commercial", work: "Retractable gate",
    photos: [
      archivedPhoto("softlogic-balustrade", "Installation overview", "Retractable lattice gate beside a curved glass railing"),
      archivedPhoto("softlogic-gate", "Gate detail", "View along the extended lattice gate indoors"),
    ],
  },
  "commercial-installations": {
    title: "Commercial installations", category: "commercial", work: "Roller shutters and grilles",
    photos: [
      archivedPhoto("commercial-storefront-grille", "Storefront grille", "Closed grille across a shopfront inside a mall"),
      archivedPhoto("commercial-arched-entry", "Roller shutter by an arched entrance", "Closed white shutter shown beside a view of the building entrance"),
      archivedPhoto("commercial-corner-shutters", "Corner shutters", "Light-coloured shutters installed on adjacent sides of a building"),
      archivedPhoto("commercial-shutter-row", "Row of commercial shutters", "Three perforated shutters across a building frontage"),
    ],
  },
} satisfies Record<string, Omit<Project, "id">>;

export const projects: readonly Project[] = Object.entries(projectRecords).map(([id, project]) => ({ id, ...project }));

const featuredProjectIds = ["cinnamon-life", "one-galle-face", "softlogic"] as const;

export const featuredProjects = featuredProjectIds.map((id) => {
  const { title, work, location, photos }: Omit<Project, "id"> = projectRecords[id];
  return {
    id, title, work, location,
    image: photos[0].image,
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
