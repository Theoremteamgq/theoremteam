import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BrandLogosSection } from "@/components/brand-logos-section";
import { clientLogos } from "@/components/client-logos-data";

const names = clientLogos.map((l) => l.name).sort();

afterEach(() => {
  cleanup();
  vi.resetModules();
  vi.doUnmock("@/components/client-logos-data");
});

describe("Shopify Build brand logo wall", () => {
  it("shows exactly the nine owner-supplied client brands", () => {
    expect(names).toHaveLength(9);

    render(<BrandLogosSection />);

    const marks = screen.getAllByRole("listitem");
    expect(marks).toHaveLength(9);

    const shown = marks
      .map((li) => li.querySelector("img")?.getAttribute("alt"))
      .sort();
    expect(shown).toEqual(names);
  });

  it("renders nothing while no client logos are supplied", async () => {
    vi.doMock("@/components/client-logos-data", () => ({ clientLogos: [] }));
    const { BrandLogosSection: EmptySection } = await import("@/components/brand-logos-section");

    const { container } = render(<EmptySection />);

    expect(container.querySelector(".sb-brands")).toBeNull();
  });
});
