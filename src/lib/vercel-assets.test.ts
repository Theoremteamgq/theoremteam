import { describe, expect, it } from "vitest";
import config from "../../vercel.json";

describe("Vercel hosted media", () => {
  it("proxies Lovable media paths to the public asset host", () => {
    expect(config.rewrites).toEqual([
      {
        source: "/__l5e/assets-v1/:path*",
        destination: "https://theoremteam.lovable.app/__l5e/assets-v1/:path*",
      },
    ]);
  });
});