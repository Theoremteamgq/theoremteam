import { CircleCheck, CircleX } from "lucide-react";
import logo from "@/assets/theorem-team-logo.png.asset.json";
import { retentionComparisonContent } from "@/components/retention-comparison-data";

export function RetentionComparison() {
  const { eyebrow, heading, intro, columns, rows } = retentionComparisonContent;

  return (
    <section className="aie-compare ret-compare" aria-labelledby="ret-compare-heading">
      <div className="aie-compare-inner">
        <header className="aie-compare-head">
          <p className="aie-compare-eyebrow">{eyebrow}</p>
          <h2 id="ret-compare-heading">{heading}</h2>
          <p>{intro}</p>
        </header>

        <div className="aie-compare-scroll" tabIndex={0} role="region" aria-label="Retention approach comparison">
          <table className="aie-compare-table">
            <colgroup>
              <col className="aie-compare-label-col" />
              <col />
              <col />
              <col className="aie-compare-theorem-col" />
            </colgroup>
            <thead>
              <tr>
                <td><span className="sr-only">Comparison criteria</span></td>
                <th scope="col">{columns[0]}</th>
                <th scope="col">{columns[1]}</th>
                <th scope="col" className="aie-compare-us">
                  <img src={logo.url} alt={columns[2]} width={379} height={128} />
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>
                    <span className="aie-compare-value"><CircleX aria-hidden="true" /><span>{row.diy}</span></span>
                  </td>
                  <td>
                    <span className="aie-compare-value"><CircleX aria-hidden="true" /><span>{row.agency}</span></span>
                  </td>
                  <td className="aie-compare-us">
                    <span className="aie-compare-value"><CircleCheck aria-hidden="true" /><span>{row.theorem}</span></span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
