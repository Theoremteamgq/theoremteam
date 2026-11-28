import { describe, expect, it } from "vitest";
import { formatPrebuiltPrice, prebuiltCheckout, prebuiltFaqs, prebuiltNiches, prebuiltPackages, prebuiltStoreImages } from "@/components/prebuilt-store-data";

describe("Pre-built store offers", () => {
  it("prices the One Product Store at $350", () => {
    expect(prebuiltPackages.find((item) => item.id === "one-product")?.price).toBe(350);
  });

  it("prices the 25 Product Store at $550", () => {
    expect(prebuiltPackages.find((item) => item.id === "twenty-five-products")?.price).toBe(550);
  });

  it("prices the 100 Product Store at $850", () => {
    expect(prebuiltPackages.find((item) => item.id === "hundred-products")?.price).toBe(850);
  });

  it("does not show the unconfirmed $399 comparison price", () => {
    expect(prebuiltPackages.every((item) => item.previousPrice !== 399)).toBe(true);
  });

  it("keeps checkout disabled until a real URL is supplied", () => {
    expect(prebuiltCheckout.url).toBeNull();
  });

  it("offers all ten supplied niche choices", () => {
    expect(prebuiltNiches).toHaveLength(10);
    expect(prebuiltNiches).toContain("Beauty & Skincare");
    expect(prebuiltNiches).toContain("Other");
  });

  it("includes all fourteen requested questions", () => {
    expect(prebuiltFaqs).toHaveLength(14);
    expect(prebuiltFaqs.at(-1)?.link?.href).toBe("/refund-policy");
  });

  it("uses only the three views derived from the supplied store image", () => {
    expect(prebuiltStoreImages.map((image) => image.id)).toEqual(["dual-mobile", "fashion-mobile", "prime-pulse-mobile"]);
    expect(prebuiltStoreImages.every((image) => image.src.includes("/__l5e/assets-v1/"))).toBe(true);
  });

  it("formats confirmed prices in USD without invented cents", () => {
    expect(formatPrebuiltPrice(499)).toBe("$499");
  });
});
