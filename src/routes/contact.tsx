import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/site-nav";
import { FinalCtaSection } from "@/components/final-cta-section";
import { SiteFooter } from "@/components/site-footer";
import { contactCards, contactEmail } from "@/components/contact-data";

const url = "https://theoremteam.lovable.app/contact";
export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Theorem Team | Shopify Ecommerce Agency" },
      { name: "description", content: "Talk to Theorem Team about Shopify design, development, CRO, ecommerce growth, retention, and custom ecommerce projects." },
      { property: "og:title", content: "Contact Theorem Team | Shopify Ecommerce Agency" },
      { property: "og:description", content: "Talk to Theorem Team about Shopify design, development, CRO, ecommerce growth, retention, and custom ecommerce projects." },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <Dialog>
      <div className="theorem-page">
        <SiteNav />
        <main className="contact-page">
          <header className="contact-hero">
            <p className="about-hero-eyebrow">CONTACT THEOREM TEAM</p>
            <h1>LET'S BUILD SOMETHING<br /> WORTH TALKING ABOUT.</h1>
            <p className="contact-hero-copy">Whether you're planning a new Shopify store, fixing what's holding your current store back, or looking for a partner to help you grow — tell us what you're working on.</p>
          </header>
          <ul className="contact-cards" aria-label="Ways to contact us">
            {contactCards.map(c => (
              <li key={c.eyebrow} className="contact-card">
                <p className="contact-card-eyebrow">{c.eyebrow}</p>
                <h2>{c.title}</h2>
                <p className="contact-card-body">{c.body}</p>
              </li>
            ))}
          </ul>
          <div className="contact-shared">
            <p>Have a question or ready to start?</p>
            <a href={`mailto:${contactEmail}`}>{contactEmail} <ArrowRight aria-hidden="true" /></a>
          </div>
          <section className="contact-cta" aria-labelledby="contact-cta-heading">
            <p className="about-hero-eyebrow">NOT SURE WHERE TO START?</p>
            <h2 id="contact-cta-heading">TELL US WHAT'S NOT WORKING.</h2>
            <p className="contact-hero-copy">You don't need to have the perfect brief. Tell us what's happening with your store, and we'll help you figure out the next step.</p>
            <Button asChild variant="project" className="hero-cta"><a href={`mailto:${contactEmail}?subject=New%20project%20enquiry`}>BUILD WITH US <ArrowRight aria-hidden="true" /></a></Button>
          </section>
        </main>
        <FinalCtaSection />
        <SiteFooter />
      </div>
      <DialogContent className="enquiry-dialog">
        <DialogTitle>Let’s build something great.</DialogTitle>
        <DialogDescription>New project enquiries are coming soon.</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
