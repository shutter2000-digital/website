import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/page";

describe("homepage wireframe", () => {
  it("renders the discovery sections in wireframe order", () => {
    render(<HomePage />);

    expect(screen.getAllByRole("region").map((section) =>
      section.getAttribute("aria-label") ?? within(section).getAllByRole("heading")[0].textContent,
    )).toEqual([
      "The ultimate roller door experts.",
      "Company-name notice",
      "Company statistics",
      "What we do",
      "What we offer",
      "Featured Projects",
      "What customers say",
      "Partner logos",
      "Get a quote",
    ]);
  });

  it("shows each service and product and keeps pending actions disconnected", () => {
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
    expect(screen.queryAllByRole("link")).toHaveLength(0);
    for (const section of [services, products, within(screen.getByRole("region", { name: "Get a quote" }))]) {
      expect(section.getAllByRole<HTMLButtonElement>("button").every((button) => button.disabled)).toBe(true);
    }
    const hero = within(screen.getByRole("region", { name: "The ultimate roller door experts." }));
    expect(hero.getAllByRole<HTMLButtonElement>("button").every((button) => button.disabled)).toBe(true);
  });

  it("shows all six featured project positions without linking to the pending project page", () => {
    render(<HomePage />);

    const projects = within(screen.getByRole("group", { name: "Featured projects gallery" }));
    expect(projects.getAllByRole("listitem")).toHaveLength(6);
    expect(projects.getByText("1 / 6")).toBeDefined();
    expect(projects.queryAllByRole("link")).toHaveLength(0);
  });

  it("renders six pending testimonials and 22 partner logo slots", () => {
    render(<HomePage />);

    const testimonials = within(screen.getByRole("group", { name: "Testimonial gallery" }));
    const partners = within(screen.getByRole("group", { name: "Partner logo gallery" }));
    expect(testimonials.getAllByText("Testimonial pending")).toHaveLength(6);
    expect(partners.getAllByRole("listitem")).toHaveLength(22);
  });
});
