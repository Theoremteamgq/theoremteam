import { describe, expect, it } from "vitest";
import { socialProfiles } from "@/components/social-profiles-data";

describe("owner-supplied social profiles", () => {
  it("uses the supplied X profile", () => {
    expect(socialProfiles.X).toBe("https://x.com/theoremteamhq");
  });
  it("uses the supplied YouTube channel", () => {
    expect(socialProfiles.YouTube).toBe("https://www.youtube.com/@theoremteam");
  });
  it("uses the supplied LinkedIn company page", () => {
    expect(socialProfiles.LinkedIn).toBe("https://www.linkedin.com/company/theoremteam/");
  });
  it("uses the supplied Instagram profile", () => {
    expect(socialProfiles.Instagram).toBe("https://www.instagram.com/theoremteamhq/");
  });
});