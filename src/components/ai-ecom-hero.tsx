import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, ShoppingBag, Sparkles, Zap } from "lucide-react";
import lovableLogo from "@/assets/platform-lovable.svg.asset.json";

export const aiEcomHeroLinks = {
  lovable: "https://lovable.dev/",
  primary: "/build-with-us",
} as const;
export const aiEcomExploreDestination: string | null = null;

const capabilities = ["AGENTIC COMMERCE", "CHATGPT ADS", "CUSTOM AI WORKFLOWS", "AI PAGE DESIGN"];
const agentActivity = ["Product discovered", "Customer intent detected", "Recommendation generated", "Checkout action prepared"];
const workflowSteps = ["Customer data", "AI analysis", "Product recommendation", "Email / Store / Ad action"];

export function AiEcomHero() {
  return (
    <section className="aie-hero" aria-labelledby="aie-heading">
      <div className="aie-hero-inner">
        <div className="aie-copy">
          <a className="aie-partner" href={aiEcomHeroLinks.lovable} target="_blank" rel="noreferrer" aria-label="Visit Lovable (opens in a new tab)">
            <img src={lovableLogo.url} alt="Lovable" width={74} height={13} />
            <span className="aie-partner-divider" aria-hidden="true" />
            <span>PARTNER</span>
            <ArrowUpRight aria-hidden="true" />
          </a>

          <p className="aie-eyebrow">AI ECOMMERCE</p>
          <h1 id="aie-heading" className="aie-heading">
            <span>BUILDING THE AI SYSTEMS</span>
            <span>BEHIND MODERN ECOMMERCE.</span>
          </h1>
          <p className="aie-description">We build practical AI systems for ecommerce brands — from agentic commerce and AI-powered advertising to custom workflows and AI-built storefront experiences.</p>

          <ul className="aie-capabilities" aria-label="AI ecommerce capabilities">
            {capabilities.map((capability) => <li key={capability}>{capability}</li>)}
          </ul>

          <div className="aie-actions">
            <Link to={aiEcomHeroLinks.primary} className="aie-button aie-button-primary">BUILD WITH US <ArrowRight aria-hidden="true" /></Link>
            {aiEcomExploreDestination ? (
              <a href={aiEcomExploreDestination} className="aie-button aie-button-secondary">EXPLORE AI ECOM <ArrowRight aria-hidden="true" /></a>
            ) : (
              <button type="button" className="aie-button aie-button-secondary" disabled>EXPLORE AI ECOM <ArrowRight aria-hidden="true" /></button>
            )}
          </div>
        </div>

        <div className="aie-visual" id="ai-ecom-visual" role="img" aria-label="An AI commerce system connecting product discovery, advertising, workflows, and storefront page design">
          <div className="aie-system-bar" aria-hidden="true">
            <span><i />THEOREM / AI COMMERCE SYSTEM</span>
            <span>LIVE SYSTEM<i /></span>
          </div>
          <div className="aie-canvas" aria-hidden="true">
            <section className="aie-panel aie-agent">
              <header className="aie-panel-head">
                <span className="aie-panel-symbol"><Sparkles /></span>
                <div><strong>AI COMMERCE AGENT</strong><small>STORE COPILOT</small></div>
                <span className="aie-status">ACTIVE</span>
              </header>
              <div className="aie-product">
                <span className="aie-product-art"><ShoppingBag /></span>
                <div><small>PRODUCT DISCOVERED</small><strong>Featured product</strong></div>
                <span>01</span>
              </div>
              <ul className="aie-activity">
                {agentActivity.map((item, index) => (
                  <li key={item}><span><Check /></span>{item}<small>{index === agentActivity.length - 1 ? "READY" : "DONE"}</small></li>
                ))}
              </ul>
            </section>

            <section className="aie-panel aie-ads">
              <header className="aie-panel-head"><div><strong>CHATGPT ADS</strong><small>CREATIVE GENERATOR</small></div><ArrowUpRight /></header>
              <div className="aie-ad-fields"><span>Campaign</span><span>Product</span><span>Audience</span><span>Creative</span></div>
              <div className="aie-ad-cards">
                {[1, 2, 3].map((concept) => <div key={concept}><i /><span>CONCEPT 0{concept}</span></div>)}
              </div>
              <footer className="aie-generated">GENERATED <ArrowRight /></footer>
            </section>

            <section className="aie-panel aie-workflow">
              <header className="aie-panel-head"><div><strong>CUSTOM AI WORKFLOW</strong><small>CONNECTED ACTIONS</small></div><Zap /></header>
              <div className="aie-flow"><span>STORE</span><ArrowRight /><span>AI</span><ArrowRight /><span>DECISION</span><ArrowRight /><span>ACTION</span></div>
              <ol className="aie-workflow-steps">
                {workflowSteps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </section>

            <section className="aie-panel aie-page-design">
              <header className="aie-panel-head"><div><strong>AI PAGE DESIGN</strong><small>STOREFRONT ASSEMBLY</small></div><span className="aie-status">BUILDING</span></header>
              <div className="aie-page-preview">
                <div className="aie-browser"><i /><i /><i /><span /></div>
                <div className="aie-page-hero"><small>HERO</small><b /><b /></div>
                <div className="aie-page-sections"><span>Product</span><span>Reviews</span><span>CTA</span></div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
