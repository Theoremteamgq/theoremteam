import { describe, expect, it } from "vitest";
import { applicationPackage, applicationSchema, applicationSubmissionSchema, emptyApplication, hasSavedApplication } from "@/lib/store-application";

const complete = { ...emptyApplication, name: "Store Test", email: "store-test@example.com", whatsapp: "+2348012345678", country: "NG", brand_name: "Test Brand", sells: "Skincare", niche: "Beauty & Skincare", confirmed: true };
describe("Mandatory store application", () => {
  it.each(["name", "email", "whatsapp", "country", "brand_name", "sells", "niche"])("requires %s before submission", field => {
    expect(applicationSchema.safeParse({ ...complete, [field]: "" }).success).toBe(false);
  });
  it("requires accurate-information confirmation", () => {
    expect(applicationSchema.safeParse({ ...complete, confirmed: false }).success).toBe(false);
  });
  it("accepts a complete application without optional answers", () => {
    expect(applicationSchema.safeParse(complete).success).toBe(true);
  });
  it("requires a Shopify URL when an existing Shopify store is selected", () => {
    expect(applicationSchema.safeParse({ ...complete, has_shopify: "Yes", shopify_url: "" }).success).toBe(false);
  });
  it("does not require a Shopify URL for a new store", () => {
    expect(applicationSchema.safeParse({ ...complete, has_shopify: "No" }).success).toBe(true);
  });
  it("rejects unsafe website schemes", () => {
    expect(applicationSchema.safeParse({ ...complete, example_url: "javascript:alert(1)" }).success).toBe(false);
  });
  it("rejects negative or fractional product counts", () => {
    for (const product_count of ["-1", "1.5"]) expect(applicationSchema.safeParse({ ...complete, product_count }).success).toBe(false);
  });
  it("rejects an unknown package", () => {
    expect(applicationSubmissionSchema.safeParse({ id: crypto.randomUUID(), token: crypto.randomUUID(), package_id: "free-store", answers: complete }).success).toBe(false);
  });
  it("resolves package prices from approved offers rather than submitted prices", () => {
    expect(applicationPackage("twenty-five-products").price).toBe(550);
    expect(applicationPackage("hundred-products").price).toBe(850);
  });
  it("blocks checkout without a saved application", () => {
    expect(hasSavedApplication(null, "proof")).toBe(false);
  });
  it("blocks checkout using another application's proof", () => {
    expect(hasSavedApplication({ token_hash: "owner-proof" }, "other-proof")).toBe(false);
  });
  it("permits the checkout check only for the saved application's proof", () => {
    expect(hasSavedApplication({ token_hash: "owner-proof" }, "owner-proof")).toBe(true);
  });
});