import { describe, expect, it } from "vitest";
import { auditSchema, emptyAudit } from "@/lib/free-audit";

const valid = { ...emptyAudit, name: "Audit Test", email: "audit@example.com", shopify_url: "https://audit-test.myshopify.com", brand_name: "Test Brand", sells: "Skincare", consent: true };
describe("Free Shopify audit qualification", () => {
  it.each(["name", "email", "shopify_url", "brand_name", "sells"])("requires %s", key => {
    expect(auditSchema.safeParse({ ...valid, [key]: "" }).success).toBe(false);
  });
  it("validates an email address", () => {
    expect(auditSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("accepts a Shopify custom domain", () => {
    expect(auditSchema.safeParse({ ...valid, shopify_url: "https://mybrand.com" }).success).toBe(true);
  });
  it.each(["mybrand.com", "javascript:alert(1)", "file:///shop", "https://localhost", "https://user:password@shop.com"])("rejects invalid or unsafe Shopify URL %s", shopify_url => {
    expect(auditSchema.safeParse({ ...valid, shopify_url }).success).toBe(false);
  });
  it("permits optional fields to be empty", () => {
    expect(auditSchema.safeParse(valid).success).toBe(true);
  });
  it("retains multiple audit areas", () => {
    expect(auditSchema.parse({ ...valid, help_with: ["Conversion rate", "Site speed", "Retention"] }).help_with).toEqual(["Conversion rate", "Site speed", "Retention"]);
  });
  it("rejects unlisted audit areas", () => {
    expect(auditSchema.safeParse({ ...valid, help_with: ["Invented service"] }).success).toBe(false);
  });
  it("requires contact consent on submission", () => {
    expect(auditSchema.safeParse({ ...valid, consent: false }).success).toBe(false);
  });
});