import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { awardsArchive } from "@/components/awards-archive-data";

const title = "Awards & Industry Recognition | Theorem Team";
const description = "Explore Theorem Team’s supplied TechBehemoths, Clutch and African Excellence recognitions across ecommerce development, web design and technology.";
export const Route = createFileRoute("/awards")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://theoremteam.lovable.app/awards" }] }),
  component: AwardsPage,
});
function AwardsPage() {
  return <div className="theorem-page"><SiteNav /><main className="awards-page">
    <header className="awards-hero"><p className="section-eyebrow">AWARDS &amp; RECOGNITION</p><h1>Our Awards &amp;<br />Industry Recognition.</h1><p>Recognition we've earned for our work across Shopify, ecommerce, CRO, design, development, and technology.</p></header>
    <section className="awards-archive" aria-labelledby="awards-archive-heading">
      <header className="awards-archive-intro"><p className="section-eyebrow">THE ARCHIVE</p><h2 id="awards-archive-heading">Recognition, One Milestone At A Time.</h2><p>A collection of awards, rankings, and industry recognition earned along the way.</p></header>
      <div className="awards-list">{awardsArchive.map(award => <article className="award-entry" key={award.id}>
        <div className="award-entry-art"><img src={award.imageUrl} alt={award.name} width={award.width} height={award.height} loading="lazy" /></div>
        <div className="award-entry-info"><p className="award-entry-meta">{award.metadata}</p><h3>{award.title}</h3><p className="award-entry-description">{award.description}</p>{award.href && <Button asChild variant="ghost" className="award-entry-link"><a href={award.href} target="_blank" rel="noopener noreferrer">VIEW RECOGNITION <ArrowRight aria-hidden="true" /></a></Button>}</div>
      </article>)}</div>
    </section>
    <section className="awards-closing"><p className="section-eyebrow">THE WORK CONTINUES</p><h2>THE BADGES ARE NICE.<br />THE WORK MATTERS MORE.</h2><p>Every recognition is ultimately connected to the work — better storefronts, stronger customer experiences, smarter ecommerce systems, and measurable growth for the brands we work with.</p><div className="awards-actions"><Button asChild variant="audit"><Link to="/case-studies">VIEW CASE STUDIES <ArrowRight aria-hidden="true" /></Link></Button><Button asChild variant="project"><Link to="/build-with-us">BUILD WITH US <ArrowRight aria-hidden="true" /></Link></Button></div></section>
  </main><SiteFooter /></div>;
}