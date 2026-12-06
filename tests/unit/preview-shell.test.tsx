import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "@/app/page";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

describe("website preview shell", () => {
  it("connects Home and keeps pending destinations disconnected", () => {
    render(<SiteHeader />);

    const navigation = within(screen.getByRole("navigation", { name: "Main navigation" }));

    expect(navigation.getAllByRole("link")).toHaveLength(1);
    expect(navigation.getByRole("link", { name: /^Home$/ }).getAttribute("href")).toBe("/");
    expect(navigation.getByText("About Us").tagName).toBe("SPAN");
    expect(navigation.getByText("Contact Us").tagName).toBe("SPAN");
  });

  it("keeps the preview guide and back-to-top links in the footer", () => {
    render(<SiteFooter />);

    const navigation = within(screen.getByRole("navigation", { name: "Footer navigation" }));

    expect(navigation.getByRole("link", { name: "Preview guide" }).getAttribute("href")).toBe("/preview");
    expect(navigation.getByRole("link", { name: "Back to top" }).getAttribute("href")).toBe("#top");
  });

  it("labels the landing page as a development preview and links to its guide", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Website development preview");
    const guideLink = screen.getByRole("link", { name: "Read the preview guide" });
    expect(guideLink.getAttribute("href")).toBe("/preview");
  });
});
