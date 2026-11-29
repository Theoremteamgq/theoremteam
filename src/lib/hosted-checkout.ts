// Payment return pages and signed webhook processing stay on Lovable.
export const hostedCheckoutOrigin = "https://theoremteam.lovable.app";

export function hostedStoreUrl(currentUrl: string): string | null {
  const url = new URL(currentUrl);
  if (url.origin !== "https://theoremteam.vercel.app" || !["/pre-built-store", "/pre-built-store/order"].includes(url.pathname)) return null;
  return `${hostedCheckoutOrigin}${url.pathname}${url.search}${url.hash}`;
}