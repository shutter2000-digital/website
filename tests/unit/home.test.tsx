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
      "Get a quote",
    ]);
  });

  it("shows each service and product and keeps pending actions disconnected", () => {
    render(<HomePage />);

    const services = within(screen.getByRole("region", { name: "What we do" }));
    const products = within(screen.getByRole("region", { name: "What we offer" }));
    expect(services.getAllByRole("listitem")).toHaveLength(3);
    expect(products.getAllByRole("listitem")).toHaveLength(6);
    expect(screen.queryAllByRole("link")).toHaveLength(0);
    expect(screen.getAllByRole<HTMLButtonElement>("button").every((button) => button.disabled)).toBe(true);
  });
});
