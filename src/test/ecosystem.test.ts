import { describe, expect, it } from "vitest";
import { ecosystemBrands } from "@/components/ecosystem-section";

describe("ecosystem brand links", () => {
  it("points Conversion Buddy at the owner-supplied site", () => {
    const buddy = ecosystemBrands.find((b) => b.name === "Conversion Buddy");
    expect(buddy?.href).toBe("https://www.conversionbuddy.agency/");
  });

  it("keeps links the owner has not supplied inactive", () => {
    const theorem = ecosystemBrands.find((b) => b.name === "Theorem Team");
    const observa = ecosystemBrands.find((b) => b.name === "Observa");
    expect(theorem?.href).toBeUndefined();
    expect(observa?.href).toBeUndefined();
    expect(observa?.status).toBe("UNDER DEVELOPMENT");
  });
});
