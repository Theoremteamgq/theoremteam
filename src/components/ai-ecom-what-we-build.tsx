import { ArrowRight } from "lucide-react";
import { aiEcomBuildContent } from "@/components/ai-ecom-build-data";

export function AiEcomWhatWeBuild() {
  const { eyebrow, heading, intro, items } = aiEcomBuildContent;

  return (
    <section className="aie-build" aria-labelledby="aie-build-heading">
      <div className="aie-build-inner">
        <div className="aie-build-visual" aria-hidden="true">
          <svg className="aie-build-links" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
            <path d="M50 50 L46 28" />
            <path d="M50 50 L66 28" />
            <path d="M50 50 L38 83" />
            <path d="M50 50 L61 75" />
          </svg>

          <span className="aie-build-core">AI</span>

          <div className="aie-build-card aie-build-store">
            <p className="aie-build-cap">Storefront</p>
            <span className="aie-build-hero" />
            <span className="aie-build-row" />
            <span className="aie-build-row is-short" />
            <span className="aie-build-pill">Buy now</span>
          </div>

          <div className="aie-build-card aie-build-chat">
            <p className="aie-build-cap">Assistant</p>
            <span className="aie-build-bubble" />
            <span className="aie-build-bubble is-ai" />
            <span className="aie-build-bubble is-short" />
          </div>

          <div className="aie-build-card aie-build-flow">
            <p className="aie-build-cap">Workflow</p>
            <span className="aie-build-flow-row"><i /><em /><i className="is-on" /><em /><i /></span>
          </div>

          <div className="aie-build-card aie-build-metric">
            <p className="aie-build-cap">Signals</p>
            <span className="aie-build-bars"><b /><b /><b /><b /></span>
          </div>
        </div>

        <div className="aie-build-copy">
          <p className="aie-build-eyebrow">{eyebrow}</p>
          <h2 className="aie-build-heading" id="aie-build-heading">
            <span>{heading[0]}</span>
            <span>{heading[1]}</span>
          </h2>
          <p className="aie-build-intro">{intro}</p>

          <ul className="aie-build-grid">
            {items.map((item) => (
              <li className="aie-build-item" key={item.n}>
                <span className="aie-build-num">{item.n}</span>
                <ArrowRight className="aie-build-arrow" aria-hidden="true" />
                <h3 className="aie-build-title">{item.title}</h3>
                <p className="aie-build-body">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
