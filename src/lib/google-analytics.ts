export const GOOGLE_ANALYTICS_ID = "G-NHCFSTNP3P";
export const GOOGLE_TAG_MANAGER_ID = "GTM-5RXQCW2F";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let lastPagePath: string | undefined;

export function initializeGoogleTagManager() {
  if (typeof window === "undefined") return;
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return;
  if (document.getElementById("theorem-google-tag-manager")) return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.id = "theorem-google-tag-manager";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_MANAGER_ID}`;
  document.head.appendChild(script);
}

export function trackGoogleAnalyticsPage(pathname: string) {
  if (typeof window === "undefined") return;
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return;

  if (!document.getElementById("theorem-google-analytics")) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function (..._args: unknown[]) {
      // Google expects the Arguments object, not an array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
    window.gtag("set", "developer_id.dZjgwMW", true);
    window.gtag("js", new Date());
    window.gtag("config", GOOGLE_ANALYTICS_ID, { send_page_view: false });

    const script = document.createElement("script");
    script.id = "theorem-google-analytics";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`;
    document.head.appendChild(script);
    lastPagePath = undefined;
  }

  if (pathname === lastPagePath) return;
  // Do not send query strings or hashes: forms and checkout URLs may hold private data.
  window.gtag?.("event", "page_view", {
    send_to: GOOGLE_ANALYTICS_ID,
    page_path: pathname,
    page_location: `${window.location.origin}${pathname}`,
    page_title: document.title,
  });
  lastPagePath = pathname;
}