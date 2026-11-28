import { CircleCheck, CircleX } from "lucide-react";
import logo from "@/assets/theorem-team-logo.png.asset.json";

const rows = [
  { label: "WHAT GETS BUILT", diy: "A collection of disconnected AI tools.", agency: "An AI solution built around a broad brief.", theorem: "Practical AI systems built around your ecommerce business." },
  { label: "HOW IT'S USED", diy: "Your team figures out how to make it work.", agency: "A solution delivered and handed over.", theorem: "AI designed around your existing workflows and customers." },
  { label: "ECOMMERCE CONTEXT", diy: "Generic prompts and automation.", agency: "AI adapted after the fact.", theorem: "AI built specifically for ecommerce operations, customers, and growth." },
  { label: "CUSTOMIZATION", diy: "Limited to existing tools.", agency: "Custom development where needed.", theorem: "Custom workflows, agents, experiences, and integrations." },
  { label: "WHAT HAPPENS AFTER LAUNCH", diy: "Figure it out yourself.", agency: "Project complete.", theorem: "Iterate, improve, and expand the system as the business grows." },
  { label: "GOAL", diy: "Use AI.", agency: "Deliver an AI project.", theorem: "Make ecommerce work better with AI." },
] as const;

export function AiEcomComparison() {
  return (
    <section className="aie-compare" aria-labelledby="aie-compare-heading">
      <div className="aie-compare-inner">
        <header className="aie-compare-head">
          <p className="aie-compare-eyebrow">WHY THEOREM TEAM</p>
          <h2 id="aie-compare-heading">WHY NOT JUST ADD AI<br />TO YOUR STORE?</h2>
          <p>AI should do more than sound impressive. We build AI systems around real ecommerce problems, workflows, and opportunities.</p>
        </header>
        <div className="aie-compare-scroll" tabIndex={0} role="region" aria-label="AI ecommerce comparison">
          <table className="aie-compare-table">
            <colgroup><col className="aie-compare-label-col" /><col /><col /><col className="aie-compare-theorem-col" /></colgroup>
            <thead>
              <tr>
                <td><span className="sr-only">Comparison criteria</span></td>
                <th scope="col">DIY AI TOOLS</th>
                <th scope="col">GENERAL AI AGENCY</th>
                <th scope="col" className="aie-compare-us"><img src={logo.url} alt="THEOREM TEAM" width={379} height={128} /></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td><span className="aie-compare-value"><CircleX aria-hidden="true" /><span>{row.diy}</span></span></td>
                  <td><span className="aie-compare-value"><CircleX aria-hidden="true" /><span>{row.agency}</span></span></td>
                  <td className="aie-compare-us"><span className="aie-compare-value"><CircleCheck aria-hidden="true" /><span>{row.theorem}</span></span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}