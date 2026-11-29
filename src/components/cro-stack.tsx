import heatmapLogo from "@/assets/platform-heatmap.svg.asset.json";
import intelligemsLogo from "@/assets/intelligems-logo.png.asset.json";

function HeatmapVisual() {
  return (
    <svg className="cro-stack-svg" viewBox="0 0 320 150" aria-hidden="true" focusable="false">
      <rect className="crop-panel" x="10" y="10" width="300" height="130" rx="8" />
      <path className="crop-line" d="M10 34H310" />
      <rect className="crop-backlog" x="26" y="48" width="120" height="76" rx="5" />
      <rect className="crop-backlog" x="160" y="48" width="134" height="18" rx="4" />
      <rect className="crop-backlog" x="160" y="74" width="96" height="10" rx="3" />
      <rect className="crop-lime-fill" x="160" y="100" width="90" height="24" rx="4" />
      <circle cx="205" cy="112" r="26" className="cro-stack-heat" />
      <circle cx="205" cy="112" r="12" className="cro-stack-heat" />
      <circle cx="86" cy="86" r="20" className="cro-stack-heat cro-stack-heat-soft" />
    </svg>
  );
}

function IntelligenceVisual() {
  return (
    <svg className="cro-stack-svg" viewBox="0 0 320 150" aria-hidden="true" focusable="false">
      <rect className="crop-panel" x="10" y="10" width="300" height="130" rx="8" />
      <path className="crop-line" d="M10 34H310" />
      {["PRICE", "OFFER", "PRODUCT"].map((label, i) => (
        <g key={label}>
          <text className="crop-label crop-muted-text" x="26" y={62 + i * 28}>{label}</text>
          <rect className="crop-backlog" x="96" y={52 + i * 28} width="196" height="12" rx="3" />
          <rect className={i === 1 ? "crop-lime-fill" : "crop-muted-fill"} x="96" y={52 + i * 28} width={[110, 168, 74][i]} height="12" rx="3" />
        </g>
      ))}
    </svg>
  );
}

const tools = [
  { name: "Heatmap", badge: "BEHAVIOR ANALYTICS", logo: heatmapLogo.url, logoAlt: "Heatmap logo", description: "See how shoppers actually interact with your store — where they click, scroll, engage, and drop off.", Visual: HeatmapVisual },
  { name: "Intelligem", badge: "ECOMMERCE INTELLIGENCE", logo: intelligemsLogo.url, logoAlt: "Intelligems logo", description: "Turn ecommerce data into clearer decisions around pricing, products, offers, and conversion opportunities.", Visual: IntelligenceVisual },
];

export function CroStackSection() {
  return (
    <section className="sbk cro-stack" aria-labelledby="cro-stack-heading">
      <div className="sbk-inner">
        <header className="sbk-head">
          <p className="sbk-eyebrow">THE TOOLS BEHIND THE OPTIMIZATION.</p>
          <h2 id="cro-stack-heading"><span>A FOCUSED CRO STACK.</span><span>BUILT FOR BETTER DECISIONS.</span></h2>
          <p>We use a focused set of tools to understand customer behavior, identify friction, and uncover opportunities for improving your Shopify store.</p>
        </header>
        <ul className="sbk-grid cro-stack-grid">
          {tools.map(({ name, badge, logo, logoAlt, description, Visual }) => (
            <li className="sbk-card" key={name}>
              <div className="sbk-top">
                <span className="sbk-logo"><img className="sbk-logo-wide" src={logo} alt={logoAlt} decoding="async" /></span>
                <div><h3>{name}</h3><p className="sbk-cat">{badge}</p></div>
              </div>
              <p className="sbk-body">{description}</p>
              <div className="cro-problem-visual cro-stack-visual"><Visual /></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
