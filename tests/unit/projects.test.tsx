import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProjectGrid } from "@/components/projects/project-grid";
import type { Project } from "@/content/projects";

vi.mock("@/components/wireframe/photo-dialog", () => ({
  PhotoDialog: ({ title }: { title: string }) => <div role="dialog" aria-label={title} />,
}));

const categories = { commercial: 19, residential: 8, repairs: 3 } as const;
const projects = Object.entries(categories).flatMap(([category, count]) =>
  Array.from({ length: count }, (_, index): Project => ({
    id: `${category}-example-${index + 1}`,
    title: `${category} example ${index + 1}`,
    category: category as Project["category"],
    work: "Synthetic installation",
    photos: [{ caption: "Installation overview", image: { src: "/synthetic-project.webp", alt: "Synthetic fixture" } }],
  })),
);

describe("project pagination", () => {
  it("reveals enough cards to open a project beyond the first batch", () => {
    const initialUrl = window.location.href;
    try {
      window.history.replaceState(null, "", "#commercial-example-17");
      render(<ProjectGrid projects={projects} />);
      expect(screen.getAllByRole("listitem")).toHaveLength(24);
      expect(screen.getByRole("dialog", { name: "commercial example 17" })).toBeDefined();
    } finally {
      window.history.replaceState(null, "", initialUrl);
    }
  });

  it("filters before slicing, appends batches with focus, and resets on a new filter", () => {
    render(<ProjectGrid projects={projects} />);
    const grid = within(screen.getByRole("list"));
    const filters = within(screen.getByRole("group", { name: "Filter projects" }));
    const more = () => screen.queryByRole("button", { name: "More installation examples" });

    fireEvent.click(filters.getByRole("button", { name: "Repairs" }));
    expect(grid.getAllByRole("listitem")).toHaveLength(3);
    expect(more()).toBeNull();
    fireEvent.click(filters.getByRole("button", { name: "Residential" }));
    expect(grid.getAllByRole("listitem")).toHaveLength(8);
    expect(more()).toBeNull();

    fireEvent.click(filters.getByRole("button", { name: "Commercial" }));
    expect(grid.getAllByRole("listitem")).toHaveLength(8);
    const card = (index: number) => grid.getByRole("button", { name: `commercial example ${index}` });
    const firstCard = card(1);
    fireEvent.click(screen.getByRole("button", { name: "More installation examples" }));
    expect(grid.getAllByRole("listitem")).toHaveLength(16);
    expect(card(9)).toBe(document.activeElement);
    expect(card(1)).toBe(firstCard);
    fireEvent.click(screen.getByRole("button", { name: "More installation examples" }));
    expect(grid.getAllByRole("listitem")).toHaveLength(19);
    expect(card(17)).toBe(document.activeElement);
    expect(more()).toBeNull();
    fireEvent.click(filters.getByRole("button", { name: "All" }));
    expect(grid.getAllByRole("listitem")).toHaveLength(8);
    fireEvent.click(filters.getByRole("button", { name: "Commercial" }));
    expect(grid.getAllByRole("listitem")).toHaveLength(8);
  });
});
