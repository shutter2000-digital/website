import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

describe("website preview shell", () => {
  it("connects Home and About Us and keeps pending destinations disconnected", () => {
    render(<SiteHeader />);

    const navigation = within(screen.getByRole("navigation", { name: "Main navigation" }));

    expect(navigation.getAllByRole("link")).toHaveLength(3);
    expect(navigation.getByRole("link", { name: /^Home$/ }).getAttribute("href")).toBe("/");
    expect(navigation.getByRole("link", { name: "About Us" }).getAttribute("href")).toBe("/about");
    expect(navigation.getByText("Contact Us").tagName).toBe("SPAN");
  });

  it("keeps the preview guide and back-to-top links in the footer", () => {
    render(<SiteFooter />);

    const navigation = within(screen.getByRole("navigation", { name: "Footer navigation" }));

    expect(navigation.getByRole("link", { name: "Preview guide" }).getAttribute("href")).toBe("/preview");
    expect(navigation.getByRole("link", { name: "About Us" }).getAttribute("href")).toBe("/about");
    expect(navigation.getByRole("link", { name: "Back to top" }).getAttribute("href")).toBe("#top");
  });
});
