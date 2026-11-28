import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import shopifyAsset from "@/assets/shopify.svg.asset.json";
import { SiteNav } from "@/components/site-nav";
import { ShopifyPartnerBadge } from "@/components/shopify-partner-badge";
import { CommerceVisual } from "@/components/commerce-visual";
import { PlatformMarquee } from "@/components/platform-marquee";
import { ServicesSection } from "@/components/services-section";
import { WhyTheoremSection } from "@/components/why-theorem-section";
import { RecognitionSection } from "@/components/recognition-section";
import { TrustStrip } from "@/components/trust-strip";
import { SelectedWorkSection } from "@/components/selected-work-section";
import { AboutTheoremSection } from "@/components/about-theorem-section";
import { ClientReviewsSection } from "@/components/client-reviews-section";
import { VideoTestimonialsSection } from "@/components/video-testimonials-section";
import { FaqSection } from "@/components/faq-section";
import { FinalCtaSection } from "@/components/final-cta-section";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Theorem Team — Award-Winning Shopify Experiences" },
      { name: "description", content: "We design, build, and optimize Shopify experiences engineered for growth. Design. Speed. Conversion. Retention." },
      { property: "og:title", content: "Theorem Team — Award-Winning Shopify Experiences" },
      { property: "og:description", content: "A multi-award-winning Shopify agency. We design, build, and optimize Shopify experiences engineered for growth." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <Dialog>
      <div className="theorem-page">
        <SiteNav />
        <main>
          <section className="commerce-hero" aria-labelledby="hero-heading">
            <div className="hero-composition">
            <div className="hero-main">
              <ShopifyPartnerBadge />
              <div className="eyebrow"><span className="status-dot" /> MULTI-AWARD-WINNING SHOPIFY AGENCY</div>
              <h1 className="hero-heading" id="hero-heading">
                <span className="headline-line">BUILDING AWARD-WINNING</span>
                <span className="headline-line headline-shopify"><span className="shopify-letter" aria-hidden="true"><img src={shopifyAsset.url} alt="" /></span><span>SHOPIFY EXPERIENCES.</span></span>
              </h1>
              <p className="hero-disciplines">DESIGN. SPEED. CONVERSION. RETENTION.</p>
              <p className="hero-copy">We design, build, and optimize high-performing Shopify experiences engineered to increase conversions, improve customer retention, and help ambitious ecommerce brands scale.</p>
              <div className="hero-actions">
                <Button asChild variant="project" className="hero-cta"><Link to="/build-with-us" aria-label="BUILD WITH US →">BUILD WITH US <ArrowRight aria-hidden="true" /></Link></Button>
                <DialogTrigger asChild><Button variant="audit" className="hero-cta">FREE AUDIT</Button></DialogTrigger>
              </div>
            </div>
            <CommerceVisual />
            </div>
          </section>
          <PlatformMarquee />
          <ServicesSection />
          <WhyTheoremSection />
          <RecognitionSection />
          <TrustStrip />
          <SelectedWorkSection />
          <ClientReviewsSection />
          <VideoTestimonialsSection />
          <AboutTheoremSection />
          <FaqSection />
          <FinalCtaSection />
        </main>
        <SiteFooter />
      </div>
      <DialogContent className="enquiry-dialog">
        <DialogTitle>Let’s build something great.</DialogTitle>
        <DialogDescription>New project enquiries are coming soon.</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
