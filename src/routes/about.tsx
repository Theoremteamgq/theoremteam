import { createFileRoute } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SiteNav } from "@/components/site-nav";
import { AboutHero } from "@/components/about-hero";
import { OurStorySection } from "@/components/our-story-section";
import { HowWeWorkSection } from "@/components/how-we-work-section";
import { TeamSection } from "@/components/team-section";
import { EcosystemSection } from "@/components/ecosystem-section";
import { FinalCtaSection } from "@/components/final-cta-section";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Theorem Team" },
      { name: "description", content: "Theorem Team is a Shopify-focused ecommerce agency helping ambitious brands design, build, and optimize better digital experiences." },
      { property: "og:title", content: "About — Theorem Team" },
      { property: "og:description", content: "Building better commerce. One store at a time." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Dialog>
      <div className="theorem-page">
        <SiteNav />
        <main><AboutHero /><OurStorySection /><HowWeWorkSection /><TeamSection /><EcosystemSection /><FinalCtaSection /></main>
        <SiteFooter />
      </div>
      <DialogContent className="enquiry-dialog">
        <DialogTitle>Let’s build something great.</DialogTitle>
        <DialogDescription>New project enquiries are coming soon.</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
