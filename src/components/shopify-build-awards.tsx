import { awardBadges } from "./award-badges";

export function ShopifyBuildAwards() {
  if (awardBadges.length === 0) return null;
  return (
    <section className="sba" aria-labelledby="sba-heading">
      <div className="sba-inner">
        <header className="sba-head">
          <p className="sba-eyebrow">AWARDS &amp; RECOGNITION</p>
          <h2 id="sba-heading">Recognized For The Work.</h2>
          <p>Our work has been recognized across ecommerce, Shopify, CRO, and digital commerce — by industry platforms and organizations that evaluate agencies and technology companies.</p>
        </header>
      </div>
      <ul className="sba-strip">
        {awardBadges.map((a) => (
          <li className="sba-card" key={a.id}>
            <p className="sba-name">{a.name}</p>
            <div className="sba-art"><img src={a.imageUrl} alt={a.name} width={a.width} height={a.height} decoding="async" /></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
