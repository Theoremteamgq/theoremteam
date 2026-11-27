import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { DialogTrigger } from "@/components/ui/dialog";
import { faqItems } from "./faq-data";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-heading">
      <div className="faq-intro">
        <p className="section-eyebrow faq-eyebrow">COMMON QUESTIONS</p>
        <h2 className="faq-heading" id="faq-heading">Common Questions.<br />Straight Answers.</h2>
        <div className="faq-more">
          <p>Have more questions?</p>
          <DialogTrigger asChild><button type="button" className="faq-chat">Chat with us. <ArrowRight aria-hidden="true" /></button></DialogTrigger>
        </div>
      </div>
      <div className="faq-list" onKeyDown={(e) => { if (e.key === "Escape") setOpen(null); }}>
        {faqItems.map((item, i) => {
          const isOpen = open === i;
          return (
            <div className={`faq-item${isOpen ? " is-open" : ""}`} key={item.q}>
              <h3>
                <button type="button" className="faq-question" id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                  <span>{item.q}</span>
                  <Plus className="faq-icon" aria-hidden="true" />
                </button>
              </h3>
              <div className="faq-answer" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} aria-hidden={!isOpen}>
                <div className="faq-answer-inner"><p>{item.a}</p></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
