import shopify from "@/assets/platform-shopify.webp.asset.json";
import figma from "@/assets/platform-figma.svg.asset.json";
import replo from "@/assets/platform-replo.svg.asset.json";
import { imageDimensions } from "@/lib/image-dimensions";

export const shopifyBuildStack = [
  { name: "Shopify", cat: "Ecommerce Platform", src: shopify.url, mark: "wide", body: "The foundation of every store we build — from storefront architecture and theme development to custom functionality and ecommerce experiences." },
  { name: "Figma", cat: "Design", src: figma.url, mark: "symbol", body: "Where we plan and design the experience before development — wireframes, responsive layouts, interfaces, and high-fidelity storefront designs." },
  { name: "Replo", cat: "Shopify Page Builder", src: replo.url, mark: "wide", body: "For flexible, high-converting Shopify pages — including landing pages, product pages, custom sections, and campaign experiences." },
] as const;

export type StackItem = { name: string; cat: string; src: string; mark: "wide" | "symbol"; body: string };

export function ShopifyBuildStack({ items = shopifyBuildStack, intro = "We keep the build stack focused so every tool has a purpose — from designing the experience to building and refining the final Shopify storefront." }: { items?: readonly StackItem[]; intro?: string } = {}) {
  return (
    <section className="sbk" aria-labelledby="sbk-heading">
      <div className="sbk-inner">
        <header className="sbk-head">
          <p className="sbk-eyebrow">THE TOOLS BEHIND THE BUILD.</p>
          <h2 id="sbk-heading">A Focused Stack.<br />Built For Shopify.</h2>
          <p>{intro}</p>
        </header>
        <ul className="sbk-grid">
          {items.map((t) => (
            <li className="sbk-card" key={t.name}>
              <div className="sbk-top">
                <span className="sbk-logo"><img className={`sbk-logo-${t.mark}`} src={t.src} alt={`${t.name} logo`} {...imageDimensions(t.src)} loading="lazy" decoding="async" /></span>
                <div><h3>{t.name}</h3><p className="sbk-cat">{t.cat}</p></div>
              </div>
              <p className="sbk-body">{t.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
