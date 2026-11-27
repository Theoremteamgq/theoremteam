import founderPortrait from "@/assets/remilekun-editorial-halftone.png.asset.json";
import { teamMembers } from "./team-data";

const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

export function TeamSection() {
  return (
    <section className="team-section" aria-labelledby="team-heading">
      <p className="about-hero-eyebrow">THE TEAM</p>
      <h2 id="team-heading" className="how-heading">THE PEOPLE BEHIND THEOREM TEAM.</h2>
      <p className="how-copy">A focused team of ecommerce specialists working across strategy, growth, design, client success, and retention to build better Shopify experiences.</p>
      <ul className="team-grid">
        {teamMembers.map((m, i) => {
          const photo = m.photo ?? (i === 0 ? founderPortrait.url : undefined);
          return (
            <li key={m.name} className="team-card">
              <div className="team-photo">
                {photo ? <img src={photo} alt={m.name} loading="lazy" decoding="async" /> : <span aria-hidden="true">{initials(m.name)}</span>}
              </div>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
