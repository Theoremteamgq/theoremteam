import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { GOOGLE_ANALYTICS_ID, GOOGLE_TAG_MANAGER_ID, initializeGoogleTagManager, trackGoogleAnalyticsPage } from "@/lib/google-analytics";

function commands() {
  return (window.dataLayer || []).map((entry) => Array.from(entry as ArrayLike<unknown>));
}

beforeEach(() => {
  document.getElementById("theorem-google-tag-manager")?.remove();
  document.getElementById("theorem-google-analytics")?.remove();
  delete window.dataLayer;
  delete window.gtag;
});

afterEach(() => {
  document.getElementById("theorem-google-tag-manager")?.remove();
  document.getElementById("theorem-google-analytics")?.remove();
  window.history.replaceState({}, "", "/");
});

describe("Google Analytics", () => {
  it("loads the supplied Tag Manager container once and preserves the shared Analytics queue", () => {
    trackGoogleAnalyticsPage("/");
    const analyticsQueue = commands();
    initializeGoogleTagManager();
    initializeGoogleTagManager();
    expect(GOOGLE_TAG_MANAGER_ID).toBe("GTM-5RXQCW2F");
    expect(document.getElementById("theorem-google-tag-manager")?.getAttribute("src")).toBe("https://www.googletagmanager.com/gtm.js?id=GTM-5RXQCW2F");
    expect(window.dataLayer?.slice(0, analyticsQueue.length).map((entry) => Array.from(entry as ArrayLike<unknown>))).toEqual(analyticsQueue);
    expect(window.dataLayer?.filter((entry) => typeof entry === "object" && entry !== null && "event" in entry && entry.event === "gtm.js")).toHaveLength(1);
  });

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