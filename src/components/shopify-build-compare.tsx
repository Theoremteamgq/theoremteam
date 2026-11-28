import logo from "@/assets/theorem-team-logo.png.asset.json";
const rows = [
  { label: "What gets built", free: "Builds what was requested.", agency: "Builds what fits the standard process.", us: "Builds around your brand, customers, and growth goals." },
  { label: "How it's judged", free: "Whether the project gets delivered.", agency: "Whether the site looks good at launch.", us: "How the Shopify experience performs after launch." },
  { label: "Who builds it", free: "Usually one person handling multiple roles.", agency: "Multiple people across design and development.", us: "A focused team across strategy, design, Shopify development, and conversion." },
  { label: "Mobile experience", free: "Mobile is often handled after desktop.", agency: "Responsive layouts are part of the checklist.", us: "Designed and tested around the mobile shopping experience." },
  { label: "Quality checks", free: "Checked before delivery.", agency: "Standard QA before launch.", us: "Performance, responsive behavior, UX, and storefront details checked before launch." },
  { label: "After launch", free: "Project ends after delivery.", agency: "Support depends on the engagement.", us: "We build with the next optimization in mind — not just launch day." },
];

const No = () => <span className="sbc-ind is-no" aria-hidden="true">×</span>;
const Yes = () => <span className="sbc-ind is-yes" aria-hidden="true">✓</span>;

export function ShopifyBuildCompare() {
  return (
    <section className="sbc" aria-labelledby="sbc-heading">
      <div className="sbc-inner">
        <header className="sbc-head">
          <p className="sbc-eyebrow">WHY THEOREM TEAM</p>
          <h2 id="sbc-heading">Why Not A Regular<br />Shopify Agency?</h2>
          <p>A Shopify store should be judged by what it does after launch — not just how it looks on launch day.</p>
        </header>
        <div className="sbc-table" role="table" aria-label="Freelancer vs typical agency vs Theorem Team">
          <div className="sbc-col sbc-col-labels" role="rowgroup">
            <div className="sbc-cell sbc-th" role="columnheader"><span className="sr-only">Comparison</span></div>
            {rows.map((r) => <div className="sbc-cell sbc-label" role="rowheader" key={r.label}>{r.label}</div>)}
          </div>
          {([["Freelancer", "free"], ["Typical Agency", "agency"], ["Theorem Team", "us"]] as const).map(([name, key]) => (
            <div className={`sbc-col${key === "us" ? " sbc-col-us" : ""}`} role="rowgroup" key={key}>
              <div className="sbc-cell sbc-th" role="columnheader">{key === "us" ? <img className="sbc-logo" src={logo.url} alt="Theorem Team" width={379} height={128} /> : name}</div>
              {rows.map((r) => (
                <div className="sbc-cell" role="cell" key={r.label}>
                  <span className="sbc-mlabel">{r.label}</span>
                  <span className="sbc-val">{key === "us" ? <Yes /> : <No />}<span>{r[key]}</span></span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
