import { describe, expect, it } from "vitest";
import { consultationSchema, consultationSteps, emptyConsultation, questions, services, revenues, trafficRanges, budgets, timelines } from "@/lib/consultation";

const valid = { name: "Test Visitor", email: "test@example.com", company: "Test Brand", website: "https://example.com", service: "CRO", challenge: "Improve checkout conversion", revenue: "$5K–$25K", traffic: "5K–25K", budget: "$2.5K–$5K", timeline: "This month", notes: "" };
describe("consultation qualification", () => {
  it("groups all questions into exactly two steps without losing answers", () => {
    expect(consultationSteps).toHaveLength(2);
    expect(consultationSteps.flat().map(q => q.key)).toEqual(questions.map(q => q.key));
    expect(consultationSteps[0].map(q => q.key)).toEqual(["name", "email", "company", "website"]);
  });
  it("requires all ten qualification answers before booking", () => {
    expect(questions).toHaveLength(11);
    expect(consultationSchema.safeParse(emptyConsultation).success).toBe(false);
    for (const key of Object.keys(valid).filter(key => key !== "notes")) {
      expect(consultationSchema.safeParse({ ...valid, [key]: "" }).success).toBe(false);
    }
  });
  it("accepts optional final notes", () => { expect(consultationSchema.safeParse(valid).success).toBe(true); });
  it("rejects unsafe website schemes and malformed emails", () => {
    expect(consultationSchema.safeParse({ ...valid, website: "javascript:alert(1)" }).success).toBe(false);
    expect(consultationSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("accepts only the supplied service choices", () => { expect(services).toEqual(["Shopify Store Build", "Shopify Redesign", "Landing Page", "CRO", "Retention", "AI Ecommerce", "Shopify App Development", "Store Performance", "Other"]); });
  it("preserves the supplied revenue choices", () => { expect(revenues).toEqual(["Pre-launch", "Under $5K", "$5K–$25K", "$25K–$100K", "$100K–$500K", "$500K+"]); });
  it("preserves the supplied traffic choices", () => { expect(trafficRanges).toEqual(["Under 5K", "5K–25K", "25K–100K", "100K–500K", "500K+"]); });
  it("preserves the supplied budget choices", () => { expect(budgets).toEqual(["Under $1K", "$1K–$2.5K", "$2.5K–$5K", "$5K–$10K", "$10K+", "Not sure yet"]); });
  it("preserves the supplied start-time choices", () => { expect(timelines).toEqual(["Immediately", "Within 2 weeks", "This month", "Next month", "Just exploring"]); });
});