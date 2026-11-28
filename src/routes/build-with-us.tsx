import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { ConsultationForm } from "@/components/consultation-form";
import { aboutStats } from "@/components/about-hero-data";
import { credibilityFigures } from "@/components/final-cta-data";
import portrait from "@/assets/remilekun-editorial-halftone.png.asset.json";

const title = "Build With Us | One-on-One With Remilekun — Theorem Team";
const description = "Tell us about your Shopify business, review your project details, and book a free discovery call with Remilekun Adeagbo, Founder & Team Lead of Theorem Team.";
export const Route = createFileRoute("/build-with-us")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://theoremteam.lovable.app/build-with-us" }] }),
  component: BuildWithUsPage,
});
function BuildWithUsPage() {
  return <div className="theorem-page"><SiteNav /><main className="consultation-page">
    <div className="consultation-layout">
      <section className="consultation-profile" aria-labelledby="consultation-heading">
        <p className="section-eyebrow">BUILD WITH US</p>
        <h1 id="consultation-heading">One-on-One With Remilekun.</h1>
        <p className="consultation-copy">Tell us about your business, what you're trying to achieve, and where you need help. We'll review your answers before the call.</p>
        <div className="consultation-portrait"><img src={portrait.url} alt="Remilekun Adeagbo" width={1024} height={1024} /><div><h2>REMILEKUN ADEAGBO</h2><p>Founder &amp; Team Lead</p><a href="mailto:remilekun@theoremteam.net">remilekun@theoremteam.net <ArrowRight size={16} aria-hidden="true" /></a></div></div>
      </section>
      <section className="consultation-right" aria-label="Project qualification and call booking"><ConsultationForm /></section>
    </div>
    <dl className="consultation-proof" aria-label="Theorem Team verified figures"><div><dt>{credibilityFigures.rating}★</dt><dd>Verified Rating</dd></div>{aboutStats.slice(1).map(stat => <div key={stat.label}><dt>{stat.value}</dt><dd>{stat.label}</dd></div>)}</dl>
    <section className="consultation-closing"><p className="section-eyebrow">READY TO BUILD SOMETHING BETTER?</p><h2>Let's talk about what's next.</h2><a href="mailto:remilekun@theoremteam.net">remilekun@theoremteam.net <ArrowRight size={16} aria-hidden="true" /></a></section>
  </main><SiteFooter /></div>;
}