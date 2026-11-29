import { Check } from "lucide-react";
import { croProgrammeColumns } from "./cro-programme-data";

function ExperimentMark() {
  return (
    <svg className="cro-prog-mark" viewBox="0 0 120 80" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="118" height="78" rx="8" className="cro-prog-frame" />
      <text x="12" y="18" className="cro-prog-tag">TEST</text>
      <rect x="12" y="28" width="44" height="40" rx="4" className="cro-prog-frame" />
      <rect x="64" y="28" width="44" height="40" rx="4" className="cro-prog-lime" />
      <text x="34" y="53" textAnchor="middle" className="cro-prog-ab">A</text>
      <text x="86" y="53" textAnchor="middle" className="cro-prog-ab">B</text>
    </svg>
  );
}

export function CroProgrammeSection() {
  return (
    <section className="cro-problem cro-prog" aria-labelledby="cro-prog-heading">
      <div className="cro-problem-inner">
        <header className="cro-problem-head">
          <p className="cro-problem-eyebrow">WHAT WE DO</p>
          <h2 id="cro-prog-heading">WE OPTIMIZE THE THINGS<br /> THAT LET YOU SCALE.</h2>
          <p className="cro-problem-intro">Testing is just one tool. We look at your whole store — from your offer and pricing to every page and customer touchpoint — and start with whatever will create the biggest opportunity first.</p>
        </header>
        <article className="cro-prog-card">
          <div className="cro-prog-top">
            <div>
              <h3>CONVERSION RATE OPTIMIZATION PROGRAMME</h3>
              <p>A dedicated CRO team that researches, prioritizes, designs, builds, tests, and measures improvements across your store. One team, from insight to implementation.</p>
            </div>
            <ExperimentMark />
          </div>
          <hr className="cro-prog-divider" />
          <p className="cro-problem-eyebrow cro-prog-label">EVERY PROGRAMME INCLUDES</p>
          <ul className="cro-prog-grid">
            {croProgrammeColumns.flat().map((item) => (
              <li key={item}><Check aria-hidden="true" size={16} strokeWidth={3} /><span>{item}</span></li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
