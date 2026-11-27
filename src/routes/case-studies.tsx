import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoAsset from "@/assets/theorem-team-logo.png.asset.json";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies — Theorem Team" },
      { name: "description", content: "Theorem Team Shopify case studies. Full project stories are coming soon; explore selected work on our homepage." },
      { property: "og:title", content: "Case Studies — Theorem Team" },
      { property: "og:description", content: "Shopify experiences, growth systems, and digital products by Theorem Team. Full project stories coming soon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CaseStudiesPreview,
});

function CaseStudiesPreview() {
  return (
    <main className="case-studies-placeholder">
      <Link to="/" aria-label="Theorem Team homepage"><img className="brand-logo" src={logoAsset.url} alt="Theorem Team" /></Link>
      <div>
        <p className="selected-work-eyebrow"><span className="status-dot" />CASE STUDIES</p>
        <h1>THE FULL STORIES.<br />COMING SOON.</h1>
        <p>Our detailed project stories are on their way.</p>
        <Button asChild variant="link" className="work-all-link"><Link to="/" hash="selected-work"><ArrowLeft aria-hidden="true" />BACK TO SELECTED WORK</Link></Button>
      </div>
    </main>
  );
}