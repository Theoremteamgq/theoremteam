import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqCategories } from "@/components/faq-page-data";

const description = "Answers to your questions about Theorem Team's Shopify design, development, landing pages, CRO, retention, AI ecommerce, process, timelines and pricing.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ | Theorem Team — Shopify & Ecommerce Questions" },
      { name: "description", content: description },
      { property: "og:title", content: "FAQ | Theorem Team — Shopify & Ecommerce Questions" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://theoremteam.lovable.app/faq" }],
  }),
  component: FaqPage,
});

function FaqPage() {
  const [open, setOpen] = useState("");
  return (
    <Dialog>
      <div className="theorem-page">
        <SiteNav />
        <main className="faq-page">
          <header className="faq-page-hero">
            <p className="faq-page-eyebrow">FAQ</p>
            <h1>QUESTIONS WE GET<br />BEFORE WE BUILD.</h1>
            <p>Most ecommerce projects start with questions. What do you actually do? How much does it cost? Can you work with an existing Shopify store? How long will it take?</p>
            <p>Here are the answers.</p>
          </header>
          <div className="faq-page-layout">
            <nav className="faq-category-nav" aria-label="FAQ categories">
              {faqCategories.map(category => <a key={category.id} href={`#${category.id}`}>{category.title}<ArrowRight aria-hidden="true" /></a>)}
            </nav>
            <Accordion type="single" collapsible value={open} onValueChange={setOpen} className="faq-page-groups">
              {faqCategories.map(category => (
                <section className="faq-page-category" key={category.id} id={category.id} aria-labelledby={`${category.id}-heading`}>
                  <h2 id={`${category.id}-heading`}>{category.title}</h2>
                  {category.items.map(item => (
                    <AccordionItem value={item.id} key={item.id} className="faq-page-item">
                      <AccordionTrigger className="faq-page-question"><span className="faq-page-number">{item.id}.</span><span>{item.question}</span></AccordionTrigger>
                      <AccordionContent className="faq-page-answer">
                        {item.paragraphs.map((paragraph, index) => <p key={index}>{paragraph.split(/(\*\*.*?\*\*)/g).map((part, i) => part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part)}</p>)}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </section>
              ))}
            </Accordion>
          </div>
          <section className="faq-page-cta" aria-labelledby="faq-cta-heading">
            <p className="faq-page-eyebrow">STILL HAVE QUESTIONS?</p>
            <h2 id="faq-cta-heading">Tell us what you're building.</h2>
            <p>Whether you need a new Shopify experience, a better-converting storefront, a focused landing page, or help figuring out what's holding your ecommerce business back, let's talk.</p>
            <Button asChild variant="project"><Link to="/contact">BUILD WITH US <ArrowRight aria-hidden="true" /></Link></Button>
          </section>
        </main>
        <SiteFooter />
      </div>
      <DialogContent className="enquiry-dialog"><DialogTitle>Let’s build something great.</DialogTitle><DialogDescription>New project enquiries are coming soon.</DialogDescription></DialogContent>
    </Dialog>
  );
}