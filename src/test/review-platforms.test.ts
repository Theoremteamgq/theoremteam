import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { googleProfileUrl, googleReviewUrl, reviewPlatforms, trustpilotProfileUrl } from "@/components/review-platforms-data";

describe("Independent review platforms", () => {
  it("lists exactly the six requested platforms", () => {
    expect(reviewPlatforms.map((platform) => platform.name)).toEqual([
      "Google",
      "Trustpilot",
      "GoodFirms",
      "Clutch",
      "TechBehemoths",
      "DesignRush",
    ]);
  });

  it("uses the owner-supplied Google profile link and the confirmed review link", () => {
    const google = reviewPlatforms.find((platform) => platform.id === "google");
    expect(googleProfileUrl).toBe("https://share.google/o0gg9hBBfFj1O8vIm");
    expect(googleReviewUrl).toBe("https://g.page/r/Caf3xGq6B6yuEBM/review");
    expect(google?.profileHref).toBe(googleProfileUrl);
    expect(google?.reviewHref).toBe(googleReviewUrl);
  });

  it("uses the supplied profile destinations", () => {
    expect(Object.fromEntries(reviewPlatforms.map((platform) => [platform.name, platform.profileHref]))).toEqual({
      Google: googleProfileUrl,
      Trustpilot: trustpilotProfileUrl,
      GoodFirms: "https://www.goodfirms.co/company/theorem-team",
      Clutch: "https://clutch.co/profile/theorem-team",
      TechBehemoths: "https://techbehemoths.com/company/theorem-team",
      DesignRush: "https://www.designrush.com/agency/profile/theorem-team",
    });
  });

  it("uses the owner-confirmed DesignRush agency profile", () => {
    const designRush = reviewPlatforms.find((platform) => platform.id === "designrush");
    expect(designRush?.profileHref).toBe("https://www.designrush.com/agency/profile/theorem-team");
  });

  it("carries the owner-supplied TechBehemoths verification link", () => {
    const techBehemoths = reviewPlatforms.find((platform) => platform.id === "techbehemoths");
    expect(techBehemoths?.verificationHref).toBe("https://techbehemoths.com/company/theorem-team");
    expect(techBehemoths?.verificationLabel).toBe("Verified on TechBehemoths");
    expect(reviewPlatforms.filter((platform) => platform.verificationHref)).toHaveLength(1);
  });

  it("renders the verification link inside the TechBehemoths card", () => {
    const route = readFileSync(resolve(process.cwd(), "src/routes/find-review-us.tsx"), "utf8");
    expect(route).toContain('data-techbehemoths-verification=""');
    expect(route).toContain("review-platform-verified");
    expect(route).toContain("platform.verificationHref");
  });
});
