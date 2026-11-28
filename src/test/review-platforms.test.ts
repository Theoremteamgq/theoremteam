import { describe, expect, it } from "vitest";
import { googleReviewUrl, reviewPlatforms, trustpilotProfileUrl } from "@/components/review-platforms-data";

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

  it("uses the owner-confirmed Google review URL for both Google actions", () => {
    const google = reviewPlatforms.find((platform) => platform.id === "google");
    expect(googleReviewUrl).toBe("https://g.page/r/Caf3xGq6B6yuEBM/review");
    expect(google?.profileHref).toBe(googleReviewUrl);
    expect(google?.reviewHref).toBe(googleReviewUrl);
  });

  it("uses the supplied profile destinations", () => {
    expect(Object.fromEntries(reviewPlatforms.map((platform) => [platform.name, platform.profileHref]))).toEqual({
      Google: googleReviewUrl,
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
});
