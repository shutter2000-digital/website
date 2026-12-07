import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

describe("website preview shell", () => {
  it("connects the homepage and implemented pages in the main navigation", () => {
    render(<SiteHeader />);

    expect(screen.getByRole("link", { name: "Shutter 2000 Plus home" }).getAttribute("href")).toBe("/");

    const navigation = within(screen.getByRole("navigation", { name: "Main navigation" }));

    expect(navigation.getByRole("link", { name: /^Home$/ }).getAttribute("href")).toBe("/");
    expect(navigation.getByRole("link", { name: "About Us" }).getAttribute("href")).toBe("/about");
    expect(navigation.getByRole("link", { name: "Projects" }).getAttribute("href")).toBe("/projects");
    expect(navigation.getByRole("link", { name: "Contact Us" }).getAttribute("href")).toBe("/contact");
    expect(navigation.getByRole("link", { name: "Easy Access with Smart Mobile App" }).getAttribute("href")).toBe("/services/smart-mobile-access");
  });

  it("keeps the preview guide and back-to-top links in the footer", () => {
    render(<SiteFooter />);

    const companyProfile = within(screen.getByRole("region", { name: "Company information" }));
    expect(companyProfile.getByRole("link", { name: "Shutter 2000 Plus home" }).getAttribute("href")).toBe("/");

    const navigation = within(screen.getByRole("navigation", { name: "Footer navigation" }));

    expect(navigation.getByRole("link", { name: "Preview guide" }).getAttribute("href")).toBe("/preview");
    expect(navigation.getByRole("link", { name: "Back to top" }).getAttribute("href")).toBe("#top");
    const company = within(screen.getByRole("navigation", { name: "Company" }));
    expect(company.getByRole("link", { name: "About Us" }).getAttribute("href")).toBe("/about");
    expect(company.getByRole("link", { name: "Contact Us" }).getAttribute("href")).toBe("/contact");
    const catalogue = within(screen.getByRole("navigation", { name: "Products & Services" }));
    expect(catalogue.getAllByRole("link")).toHaveLength(9);
    expect(catalogue.getByRole("link", { name: "Door Branding" }).getAttribute("href")).toBe("/services/door-branding");
    expect(catalogue.getByRole("link", { name: "Door Accessories" }).getAttribute("href")).toBe("/products/door-accessories");
    const contact = within(screen.getByRole("region", { name: "Contact" }));
    expect(contact.getByText(/No\. 12, Kawdana Broadway/)).toBeDefined();
    expect(contact.getAllByRole("link")).toHaveLength(5);
    expect(contact.getByText("Hotline +94 777 344 774").closest("a")).toBeNull();
  });
});
