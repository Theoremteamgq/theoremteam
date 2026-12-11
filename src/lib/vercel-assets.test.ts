import { describe, expect, it } from "vitest";
import config from "../../vercel.json";
import { hostedCheckoutOrigin, hostedStoreUrl } from "./hosted-checkout";

describe("Vercel hosted media", () => {
  it("proxies Lovable media paths to the public asset host", () => {
    expect(config.rewrites).toContainEqual(
      {
        source: "/__l5e/assets-v1/:path*",
        destination: "https://theoremteam.lovable.app/__l5e/assets-v1/:path*",
      },
    );
  });
  it("forwards form emails, newsletter, checkout and status RPCs to Lovable", () => {
    expect(config.rewrites).toContainEqual({
      source: "/_serverFn/:path*",
      destination: "https://theoremteam.lovable.app/_serverFn/:path*",
    });
  });
  it("keeps payment return pages hosted on Lovable", () => {
    expect(hostedCheckoutOrigin).toBe("https://theoremteam.lovable.app");
  });
  it("keeps store application and cancellation recovery on the same Lovable origin", () => {
    expect(hostedStoreUrl("https://theoremteam.vercel.app/pre-built-store?checkout=cancelled#prebuilt-product")).toBe("https://theoremteam.lovable.app/pre-built-store?checkout=cancelled#prebuilt-product");
    expect(config.redirects).toContainEqual({ source: "/pre-built-store", destination: "https://theoremteam.lovable.app/pre-built-store", permanent: false });
    expect(config.redirects).toContainEqual({ source: "/pre-built-store/order", destination: "https://theoremteam.lovable.app/pre-built-store/order", permanent: false });
  });
  it("leaves other pages and hosts unchanged", () => {
    expect(hostedStoreUrl("https://theoremteam.vercel.app/blog")).toBeNull();
    expect(hostedStoreUrl("https://theoremteam.lovable.app/pre-built-store")).toBeNull();
    expect(hostedStoreUrl("https://theoremteam.vercel.app.attacker.example/pre-built-store")).toBeNull();
  });
});