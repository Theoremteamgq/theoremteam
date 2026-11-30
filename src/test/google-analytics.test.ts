import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { GOOGLE_ANALYTICS_ID, trackGoogleAnalyticsPage } from "@/lib/google-analytics";

function commands() {
  return (window.dataLayer || []).map((entry) => Array.from(entry as ArrayLike<unknown>));
}

beforeEach(() => {
  document.getElementById("theorem-google-analytics")?.remove();
  delete window.dataLayer;
  delete window.gtag;
});

afterEach(() => {
  document.getElementById("theorem-google-analytics")?.remove();
  window.history.replaceState({}, "", "/");
});

describe("Google Analytics", () => {
  it("uses the supplied GA4 ID and the Google tag loader, not the GTM loader", () => {
    trackGoogleAnalyticsPage("/");
    expect(GOOGLE_ANALYTICS_ID).toBe("G-NHCFSTNP3P");
    const script = document.getElementById("theorem-google-analytics");
    expect(script?.getAttribute("src")).toBe("https://www.googletagmanager.com/gtag/js?id=G-NHCFSTNP3P");
    expect(commands()).toContainEqual(["config", "G-NHCFSTNP3P", { send_page_view: false }]);
  });

  it("initializes once and sends one page view per distinct navigation", () => {
    trackGoogleAnalyticsPage("/");
    trackGoogleAnalyticsPage("/");
    trackGoogleAnalyticsPage("/about");
    expect(commands().filter((command) => command[0] === "js")).toHaveLength(1);
    const views = commands().filter((command) => command[1] === "page_view");
    expect(views).toHaveLength(2);
    expect(views[1]?.[2]).toMatchObject({ page_path: "/about", send_to: "G-NHCFSTNP3P" });
  });

  it("does not include URL query strings or fragments in page locations", () => {
    window.history.replaceState({}, "", "/blog?email=private@example.com#private");
    trackGoogleAnalyticsPage("/blog");
    expect(commands().find((command) => command[1] === "page_view")?.[2]).toMatchObject({
      page_location: `${window.location.origin}/blog`, page_path: "/blog",
    });
  });
});