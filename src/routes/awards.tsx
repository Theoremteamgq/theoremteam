import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { awardsByYear } from "@/components/awards-archive-data";
import { FinalCtaSection } from "@/components/final-cta-section";

const title = "Awards & Industry Recognition | Theorem Team";
const description = "Explore Theorem Team’s supplied TechBehemoths, Clutch and African Excellence recognitions across ecommerce development, web design and technology.";
export const Route = createFileRoute("/awards")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://theoremteam.lovable.app/awards" }] }),
  component: AwardsPage,
});
function AwardsPage() {
  return <div className="theorem-page"><SiteNav /><main><div className="awards-page">
    <header className="awards-hero"><p className="section-eyebrow">AWARDS &amp; RECOGNITION</p><h1>Our Awards &amp;<br />Industry Recognition.</h1><p>Recognition we've earned for our work across Shopify, ecommerce, CRO, design, development, and technology.</p></header>
    <section className="awards-archive" aria-labelledby="awards-archive-heading">
      <header className="awards-archive-intro"><p className="section-eyebrow">THE ARCHIVE</p><h2 id="awards-archive-heading">Recognition, One Milestone At A Time.</h2><p>A collection of awards, rankings, and industry recognition earned along the way.</p></header>
      <div className="awards-groups">{awardsByYear.map(group => <section className="awards-year-group" key={group.key} aria-labelledby={`awards-year-${group.key}`}>
        <header className="awards-year-heading"><h3 id={`awards-year-${group.key}`}>{group.label}</h3><span>{group.awards.length} {group.awards.length === 1 ? "recognition" : "recognitions"}</span></header>
        <div className="awards-list">{group.awards.map(award => <article className="award-entry" key={award.id}>
          <div className="award-entry-art"><img src={award.imageUrl} alt={award.name} width={award.width} height={award.height} loading="lazy" /></div>
          <div className="award-entry-info"><p className="award-entry-meta">{award.metadata}</p><h3>{award.title}</h3><p className="award-entry-description">{award.description}</p></div>
        </article>)}</div>
      </section>)}</div>
    </section>
    </div><FinalCtaSection />
  </main><SiteFooter /></div>;
}