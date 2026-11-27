import { ArrowRight, ImageIcon, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { companyOrigin } from "./about-theorem-data";

export function AboutTheoremSection() {
  return (
    <section className="about-theorem-section" id="about-theorem" aria-labelledby="about-theorem-heading">
      <div className="about-theorem-inner">
        <header className="about-theorem-header">
          <p>FOUNDED IN {companyOrigin.founded}</p>
          <h2 id="about-theorem-heading">BUILDING BETTER COMMERCE.<br />FROM DAY ONE.</h2>
        </header>
        <div className="about-theorem-panel">
          <div className="about-theorem-story">
            <p>Theorem Team was founded in {companyOrigin.founded} by {companyOrigin.founder} with a simple ambition: to build better ecommerce experiences for brands that want to grow.</p>
            <p>What started as a Shopify-focused agency has grown into a team working across Shopify design and development, landing pages, conversion optimization, retention, and ecommerce technology.</p>
            <p>We believe a great ecommerce experience is more than a beautiful storefront. It should be fast, intuitive, easy to navigate, built around the customer, and connected to the business goals behind it.</p>
            <p>That's why we combine strategy, design, development, and performance thinking in the work we do — building experiences that don't just look better, but are designed to perform better.</p>
            <p>Today, Theorem Team works with ambitious ecommerce brands to build, improve, and scale the digital experiences behind their businesses.</p>
            <Dialog>
              <DialogTrigger asChild><Button variant="outline" className="about-theorem-cta">ABOUT THEOREM <ArrowRight aria-hidden="true" /></Button></DialogTrigger>
              <DialogContent>
                <DialogTitle>More about Theorem Team</DialogTitle>
                <DialogDescription>Our full company story is coming soon.</DialogDescription>
              </DialogContent>
            </Dialog>
          </div>
          <div className="about-theorem-founder">
            <div className="founder-photo-placeholder" role="img" aria-label="Placeholder for a photograph of Remilekun Adeagbo">
              <ImageIcon aria-hidden="true" strokeWidth={1} />
              <span>FOUNDER PHOTO</span>
              <small>Remilekun Adeagbo · Photograph coming soon</small>
            </div>
            <figure className="founder-quote">
              <Quote aria-hidden="true" />
              <div>
                <blockquote>“We didn't build Theorem Team to be just another ecommerce agency. We built it to do the work differently — with more focus on the details, the customer, and the results.”</blockquote>
                <figcaption><strong>{companyOrigin.founder}</strong><span>Founder, Theorem Team</span></figcaption>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}