import { Check, MoveHorizontal, X } from "lucide-react";
import logoAsset from "@/assets/theorem-team-logo.png.asset.json";

type ComparisonRow = {
  criterion: string;
  diy: string;
  freelancer: string;
  agency: string;
  theorem: string;
};

const comparisonRows: ComparisonRow[] = [
  { criterion: "Strategy", diy: "You figure it out", freelancer: "Depends on the brief", agency: "Often template-led", theorem: "Strategy comes before design" },
  { criterion: "Shopify expertise", diy: "Limited", freelancer: "Varies by experience", agency: "General ecommerce", theorem: "Shopify-first expertise" },
  { criterion: "Design", diy: "Generic or AI-generated", freelancer: "Depends on the designer", agency: "Often built from existing systems", theorem: "Custom, conversion-focused experiences" },
  { criterion: "Performance", diy: "Not guaranteed", freelancer: "Depends on implementation", agency: "Varies by project", theorem: "Speed and UX built into the process" },
  { criterion: "Conversion", diy: "Best guesses", freelancer: "Usually not the focus", agency: "CRO may not be the core focus", theorem: "Designed around customer behavior" },
  { criterion: "After launch", diy: "You're on your own", freelancer: "Often project-based", agency: "Often limited", theorem: "Built to improve as your store grows" },
];

function AlternativeValue({ children }: { children: string }) {
  return <span className="comparison-value"><X aria-hidden="true" />{children}</span>;
}

export function WhyTheoremSection() {
  return (
    <section className="why-theorem-section" aria-labelledby="why-theorem-heading">
      <div className="why-theorem-inner">
        <div className="why-theorem-header">
          <div>
            <p className="why-theorem-eyebrow"><span className="status-dot" />WHY THEOREM</p>
            <h2 id="why-theorem-heading">NOT ALL SHOPIFY BUILDS ARE CREATED EQUAL.</h2>
          </div>
          <p className="why-theorem-intro">The difference isn't just who builds your store. It's the strategy, experience, performance, and thinking behind it.</p>
        </div>

        <div className="comparison-container">
          <div className="comparison-scroll" tabIndex={0} role="region" aria-label="Shopify build comparison; scroll horizontally to see every option" aria-describedby="comparison-scroll-hint">
            <table className="comparison-table">
              <caption className="sr-only">How Theorem Team compares with DIY and AI, freelancers, and typical agencies</caption>
              <colgroup>
                <col className="comparison-col-criteria" />
                <col />
                <col />
                <col />
                <col className="comparison-col-theorem" />
              </colgroup>
              <thead>
                <tr>
                  <th className="comparison-criteria" scope="col">COMPARISON POINT</th>
                  <th scope="col">DIY / AI</th>
                  <th scope="col">FREELANCER</th>
                  <th scope="col">TYPICAL AGENCY</th>
                  <th className="comparison-theorem comparison-theorem-heading" scope="col">
                    <img className="comparison-logo" src={logoAsset.url} alt="Theorem Team" width={379} height={128} />
                    <span className="comparison-recommended">RECOMMENDED</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.criterion}>
                    <th className="comparison-criteria" scope="row">{row.criterion}</th>
                    <td><AlternativeValue>{row.diy}</AlternativeValue></td>
                    <td><AlternativeValue>{row.freelancer}</AlternativeValue></td>
                    <td><AlternativeValue>{row.agency}</AlternativeValue></td>
                    <td className="comparison-theorem"><span className="comparison-value"><Check aria-hidden="true" />{row.theorem}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="comparison-scroll-hint" id="comparison-scroll-hint"><MoveHorizontal aria-hidden="true" />Swipe to compare all options</p>
        </div>
      </div>
    </section>
  );
}
