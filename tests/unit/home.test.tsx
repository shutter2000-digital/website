import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/page";
import { TestimonialCard } from "@/components/wireframe/testimonial-card";

describe("homepage wireframe", () => {
  it("renders the homepage sections with company statistics immediately after the hero", () => {
    render(<HomePage />);

    expect(screen.getAllByRole("region").map((section) =>
      section.getAttribute("aria-label") ?? within(section).getAllByRole("heading")[0].textContent,
    )).toEqual([
      "The ultimate roller door experts.",
      "Company statistics",
      "What we do",
      "What we offer",
      "Featured Projects",
      "What customers say",
      "Partners we’ve worked with",
      "Let’s bring your plans to life together.",
    ]);
    expect(screen.queryByText("Sinhala company-name notice pending")).toBeNull();
  });

  it("shows each service and product and connects the implemented destinations", () => {
    render(<HomePage />);

    const servicesSection = screen.getByRole("region", { name: "What we do" });
    const productsSection = screen.getByRole("region", { name: "What we offer" });
    const services = within(servicesSection);
    const products = within(productsSection);
    expect(servicesSection.id).toBe("services");
    expect(productsSection.id).toBe("products");
    expect(services.getAllByRole("listitem")).toHaveLength(3);
    expect(products.getAllByRole("listitem")).toHaveLength(6);
    expect(services.queryByText("View all services")).toBeNull();
    expect(within(services.getByRole("list")).getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/services/smart-mobile-access", "/services/door-repair-and-services", "/services/door-branding",
    ]);
    expect(products.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/products/roller-doors", "/products/roller-shutters", "/products/gates", "/products/fire-resistant-shutters",
      "/products/retractable-gates", "/products/door-accessories",
    ]);
    const repair = within(services.getByRole("group", { name: "Need a repair or service?" }));
    expect(repair.getByRole("heading", { level: 3, name: "Need a repair or service?" })).toBeDefined();
    expect(repair.getByRole<HTMLButtonElement>("button", { name: "Call for repairs" }).disabled).toBe(true);
    expect(repair.getByRole("link", { name: "See repair services" }).getAttribute("href")).toBe("/services/door-repair-and-services");
    const hero = within(screen.getByRole("region", { name: "The ultimate roller door experts." }));
    expect(hero.getByRole("link", { name: "Get a Quote" }).getAttribute("href")).toBe("/contact");
    const quote = within(screen.getByRole("region", { name: "Let’s bring your plans to life together." }));
    expect(quote.getByRole("link", { name: "Contact us" }).getAttribute("href")).toBe("/contact");
    expect(hero.getByRole("link", { name: "Our Projects" }).getAttribute("href")).toBe("/projects");
  });

  it("links the three featured tiles to their project galleries", () => {
    render(<HomePage />);

    const projects = within(screen.getByRole("region", { name: "Featured Projects" }));
    expect(projects.getByRole("heading", { name: "Featured Projects", level: 2 }).classList.contains("sr-only")).toBe(false);
    expect(projects.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent)).toEqual([
      "One Galle Face", "New Manning Market", "Cinnamon Life",
    ]);
    expect(projects.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/projects#one-galle-face", "/projects#new-manning-market", "/projects#cinnamon-life",
    ]);
    expect(projects.getAllByText("Illustrative photo")).toHaveLength(3);
    expect(projects.getByRole("link", { name: "View project New Manning Market" }).getAttribute("aria-describedby"))
      .toBe(projects.getByText(/Peliyagoda/).id);
  });

  it("renders the original six testimonials and 21 partner logos", () => {
    render(<HomePage />);

    const testimonials = within(screen.getByRole("group", { name: "Testimonial carousel" }));
    const partners = within(screen.getByRole("region", { name: "Partners we’ve worked with" }));
    expect(testimonials.getAllByRole("blockquote")).toHaveLength(6);
    expect(testimonials.getByText("Thimira Nirasha", { exact: true })).toBeDefined();
    expect(partners.getAllByRole("img")).toHaveLength(21);
  });

  it("puts testimonial details in the carousel card attribution", () => {
    render(<TestimonialCard
      id="fixture"
      variant="carousel"
      quote="Example quote"
      name="Example author"
      location="Example location"
      project="Example project"
    />);

    expect(screen.getByText("“Example quote”").tagName).toBe("BLOCKQUOTE");
    const attribution = within(screen.getByText("Example author").closest("figcaption")!);
    expect(attribution.getByText("Example location")).toBeDefined();
    expect(attribution.getByText("Example project")).toBeDefined();
  });
});
