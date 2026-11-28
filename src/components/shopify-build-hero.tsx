import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import shopifyMark from "@/assets/shopify.svg.asset.json";

export function ShopifyBuildHero() {
  return (
    <section className="sb-hero" aria-labelledby="sb-hero-heading">
      <p className="sb-pill">
        <img src={shopifyMark.url} alt="" width={18} height={18} />
        <span className="sb-pill-brand">SHOPIFY</span>
        <span className="sb-pill-divider" aria-hidden="true" />
        <span>PARTNER AGENCY <span aria-hidden="true">→</span></span>
      </p>
      <p className="sb-eyebrow">SHOPIFY ECOMMERCE DEVELOPMENT</p>
      <h1 id="sb-hero-heading" className="sb-heading">THE SHOPIFY AGENCY<br />THAT BUILDS TO SELL.</h1>
      <p className="sb-copy">We design and build Shopify stores, landing pages, and custom features around your brand, your customers, and your growth goals. Fast, clean builds made to perform.</p>
      <Link to="/build-with-us" className="sb-cta">BUILD YOUR SHOPIFY STORE <ArrowRight aria-hidden="true" size={18} className="sb-cta-arrow" /></Link>
      <p className="sb-proof">SHOPIFY-FIRST · STRATEGY-LED · BUILT FOR GROWTH</p>
    </section>
  );
}
