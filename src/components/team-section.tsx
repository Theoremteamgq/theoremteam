import founderPortrait from "@/assets/remilekun-editorial-halftone.png.asset.json";
import { teamMembers } from "./team-data";
import { imageDimensions } from "@/lib/image-dimensions";

const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

const founder = teamMembers[0]!;
const team = teamMembers.slice(1);

export function TeamSection() {
  return (
    <section className="team-section" aria-labelledby="team-heading">
      <p className="about-hero-eyebrow">THE TEAM</p>
      <h2 id="team-heading" className="how-heading">THE PEOPLE BEHIND THEOREM TEAM.</h2>
      <p className="how-copy">A focused team of ecommerce specialists working across strategy, growth, design, wholesale & B2B, and retention to build better Shopify experiences.</p>
      <div className="team-layout">
        <article className="team-card team-founder">
          <div className="team-photo team-founder-photo">
            <img src={founderPortrait.url} alt={founder.name} {...imageDimensions(founderPortrait.url)} loading="lazy" decoding="async" />
          </div>
          <h3>{founder.name}</h3>
          <p>{founder.role}</p>
        </article>
        <ul className="team-grid" aria-label="Team members">
          {team.map((m) => (
            <li key={m.name} className="team-card">
              <div className="team-photo">
                {m.photo ? <img src={m.photo} alt={m.name} {...imageDimensions(m.photo)} loading="lazy" decoding="async" /> : <span aria-hidden="true">{initials(m.name)}</span>}
              </div>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
