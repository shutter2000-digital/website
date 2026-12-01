import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "@/app/page";
import { SiteHeader } from "@/components/layout/site-header";

describe("website preview shell", () => {
  it("exposes the two preview routes in the main navigation", () => {
    render(<SiteHeader />);

    const navigation = within(screen.getByRole("navigation", { name: "Main navigation" }));

    expect(navigation.getAllByRole("link")).toHaveLength(2);
    expect(navigation.getByRole("link", { name: /^Home$/ }).getAttribute("href")).toBe("/");
    expect(navigation.getByRole("link", { name: "Preview guide" }).getAttribute("href")).toBe("/preview");
  });

  it("labels the landing page as a development preview and links to its guide", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Website development preview");
    const guideLink = screen.getByRole("link", { name: "Read the preview guide" });
    expect(guideLink.getAttribute("href")).toBe("/preview");
  });
});
