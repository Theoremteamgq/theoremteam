import heatmapLogo from "@/assets/platform-heatmap.svg.asset.json";
import intelligemsLogo from "@/assets/intelligems-logo.png.asset.json";
import { imageDimensions } from "@/lib/image-dimensions";

const tools = [
  { name: "Heatmap", badge: "BEHAVIOR ANALYTICS", logo: heatmapLogo.url, logoAlt: "Heatmap logo", description: "See how shoppers actually interact with your store — where they click, scroll, engage, and drop off." },
  { name: "Intelligem", badge: "ECOMMERCE INTELLIGENCE", logo: intelligemsLogo.url, logoAlt: "Intelligems logo", description: "Turn ecommerce data into clearer decisions around pricing, products, offers, and conversion opportunities." },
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
          {tools.map(({ name, badge, logo, logoAlt, description }) => (
            <li className="sbk-card" key={name}>
              <div className="sbk-top">
                <span className="sbk-logo"><img className="sbk-logo-wide" src={logo} alt={logoAlt} {...imageDimensions(logo)} loading="lazy" decoding="async" /></span>
                <div><h3>{name}</h3><p className="sbk-cat">{badge}</p></div>
              </div>
              <p className="sbk-body">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
