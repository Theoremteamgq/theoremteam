import { describe, expect, it } from "vitest";
import { newsletterSchema } from "./newsletter";
describe("newsletter signup", () => {
  it("accepts the three sources and rejects others", () => {
    for (const source of ["blog-hero", "blog-section", "footer"]) expect(newsletterSchema.safeParse({ email: "A@B.co", source }).success).toBe(true);
    expect(newsletterSchema.safeParse({ email: "a@b.co", source: "popup" }).success).toBe(false);
  });
  it("rejects invalid emails", () => { expect(newsletterSchema.safeParse({ email: "nope", source: "footer" }).success).toBe(false); });
});
