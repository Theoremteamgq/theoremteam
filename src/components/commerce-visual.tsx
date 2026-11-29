import { ArrowUpRight, Check, MousePointer2, ShoppingCart, Zap } from "lucide-react";
import shopifyAsset from "@/assets/shopify.svg.asset.json";
import { ProjectWall } from "./project-wall";
import { projectScreenshots } from "./project-screenshots";

export function CommerceVisual() {
  if (projectScreenshots.length > 0) return <ProjectWall projects={projectScreenshots} />;
  return (
    <div className="commerce-visual" role="img" aria-label="Illustrative Shopify storefront with performance charts and checkout details">
      <div className="commerce-orbit commerce-orbit-outer" aria-hidden="true" />
      <div className="commerce-orbit commerce-orbit-inner" aria-hidden="true" />
      <span className="visual-coordinate coordinate-top">COMMERCE / CONCEPT 01</span>
      <span className="visual-coordinate coordinate-bottom">DESIGNED FOR THE NEXT CHAPTER ↗</span>
      <div className="visual-bag"><img src={shopifyAsset.url} alt="" width={24} height={24} /></div>
      <div className="performance-float">
        <div className="float-heading"><span>STORE PERFORMANCE</span><ArrowUpRight /></div>
        <div className="performance-caption"><Zap /> Built for speed.</div>
        <div className="performance-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        <div className="float-footer"><span>OPTIMIZED EXPERIENCE</span><span className="visual-status"><Check /> READY</span></div>
      </div>
      <div className="conversion-float">
        <div className="float-heading"><span>CONVERSION</span><MousePointer2 /></div>
        <svg className="conversion-chart" viewBox="0 0 180 65" fill="none" aria-hidden="true">
          <path className="chart-grid" d="M0 15H180M0 35H180M0 55H180" />
          <path className="chart-fill" d="M0 58L20 48L40 51L60 32L80 38L100 24L120 27L140 10L160 15L180 3V65H0Z" />
          <path className="chart-stroke" d="M0 58L20 48L40 51L60 32L80 38L100 24L120 27L140 10L160 15L180 3" />
        </svg>
        <div className="float-footer">EVERY INTERACTION COUNTS <ArrowUpRight /></div>
      </div>
      <div className="checkout-float"><span className="checkout-symbol"><ShoppingCart /></span><div><span className="checkout-label">CHECKOUT EXPERIENCE</span><strong>Less friction. More possibility.</strong></div><Check className="checkout-check" /></div>
      <div className="visual-crosshair crosshair-one" aria-hidden="true">+</div>
      <div className="visual-crosshair crosshair-two" aria-hidden="true">+</div>
    </div>
  );
}