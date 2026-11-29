import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { DialogTrigger } from "@/components/ui/dialog";
import { faqItems } from "./faq-data";
import { hubspotChatAvailable, openHubSpotChat } from "@/lib/hubspot-chat";

type FaqItem = { q: string; a: string };

/** items/contactLink let other pages reuse the accordion; default is the homepage preview with the enquiry dialog. */
export function FaqSection({ items = faqItems, contactLink = false, id = "faq" }: { items?: readonly FaqItem[]; contactLink?: boolean; id?: string } = {}) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="faq-section" id={id} aria-labelledby={`${id}-heading`}>
      <div className="faq-intro">
        <p className="section-eyebrow faq-eyebrow">COMMON QUESTIONS</p>
        <h2 className="faq-heading" id={`${id}-heading`}>Common Questions.<br />Straight Answers.</h2>
        <div className="faq-more">
          <p>Have more questions?</p>
          {hubspotChatAvailable() ? <button type="button" className="faq-chat" onClick={openHubSpotChat}>Chat with us. <ArrowRight aria-hidden="true" /></button> : contactLink ? <Link to="/contact" className="faq-chat">Chat with us. <ArrowRight aria-hidden="true" /></Link> : <DialogTrigger asChild><button type="button" className="faq-chat">Chat with us. <ArrowRight aria-hidden="true" /></button></DialogTrigger>}
        </div>
      </div>
      <div className="faq-list" onKeyDown={(e) => { if (e.key === "Escape") setOpen(null); }}>
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div className={`faq-item${isOpen ? " is-open" : ""}`} key={item.q}>
              <h3>
                <button type="button" className="faq-question" id={`${id}-q-${i}`} aria-expanded={isOpen} aria-controls={`${id}-a-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                  <span>{item.q}</span>
                  <Plus className="faq-icon" aria-hidden="true" />
                </button>
              </h3>
              <div className="faq-answer" id={`${id}-a-${i}`} role="region" aria-labelledby={`${id}-q-${i}`} aria-hidden={!isOpen}>
                <div className="faq-answer-inner"><p>{item.a}</p></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
