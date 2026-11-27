import { aboutStats } from "./about-hero-data";

export function AboutHero() {
  return (
    <section className="about-hero" aria-labelledby="about-hero-heading">
      <p className="about-hero-eyebrow">ABOUT THEOREM TEAM</p>
      <h1 id="about-hero-heading" className="about-hero-heading">BUILDING BETTER COMMERCE.<br />ONE STORE AT A TIME.</h1>
      <p className="about-hero-copy">Theorem Team is a Shopify-focused ecommerce agency helping ambitious brands design, build, and optimize better digital experiences.</p>
      <dl className="about-stats">
        {aboutStats.map((s) => (
          <div className="about-stat" key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
      <p className="about-hero-meta">SHOPIFY-FIRST · DESIGN · DEVELOPMENT · CRO · RETENTION · AI ECOM</p>
    </section>
  );
}
