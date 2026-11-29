import { ArrowRight, Bot, Check, LayoutTemplate, MousePointerClick, RefreshCcw, ShoppingBag, type LucideIcon } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { DialogTrigger } from "@/components/ui/dialog";

type Service = { title: string; icon: LucideIcon; description: string; included: [string, string, string]; page?: "/shopify-build" | "/landing-pages" | "/ai-ecom" | "/services/retention" | "/services/cro" };

export const serviceCards: Service[] = [
  { title: "SHOPIFY BUILD", icon: ShoppingBag, description: "We design and build high-performing Shopify stores around your brand, customers, and growth goals — from UX and storefront architecture to development and performance.", included: ["Store strategy & UX", "Custom Shopify development", "Performance optimization"], page: "/shopify-build" },
  { title: "LANDING PAGES", icon: LayoutTemplate, description: "We create focused Shopify landing pages designed around your offer, your audience, and the actions that matter most to your business.", included: ["Conversion-focused strategy", "Custom page design", "Shopify / Replo development"], page: "/landing-pages" },
  { title: "AI ECOM", icon: Bot, description: "We build practical AI-powered systems that automate repetitive ecommerce work, improve decision-making, and help teams operate faster.", included: ["AI workflow strategy", "Custom AI systems", "Ecommerce automation"], page: "/ai-ecom" },
  { title: "RETENTION", icon: RefreshCcw, description: "We build retention systems that bring customers back, increase repeat purchases, and create stronger long-term customer value.", included: ["Customer journey strategy", "Retention systems", "Repeat-purchase optimization"], page: "/services/retention" },
  { title: "CRO", icon: MousePointerClick, description: "We identify the friction holding your store back and turn existing traffic into more customers and revenue through focused conversion optimization.", included: ["Conversion analysis", "UX & funnel optimization", "Testing strategy"], page: "/services/cro" },
];

export function ServicesSection() {
  return (
    <section className="services-section" aria-labelledby="services-heading">
      <div className="services-header">
        <h2 id="services-heading">WHAT WE BUILD</h2>
        <p>From Shopify experiences to conversion systems, we build the digital infrastructure ambitious ecommerce brands need to grow.</p>
      </div>
      <div className="services-grid">
        {serviceCards.map(({ title, icon: Icon, description, included, page }, i) => (
          <article className={`service-card${i < 2 ? " service-card-wide" : ""}`} key={title}>
            <div className="service-top">
              <span className="service-index">0{i + 1}</span>
              <Icon className="service-icon" aria-hidden="true" strokeWidth={1.5} />
            </div>
            <h3>{title}</h3>
            <p className="service-desc">{description}</p>
            <hr />
            <p className="service-label">WHAT'S INCLUDED</p>
            <ul>
              {included.map((item) => (<li key={item}><Check aria-hidden="true" />{item}</li>))}
            </ul>
            {page ? (
              <Link to={page} className="service-cta">LEARN MORE <ArrowRight aria-hidden="true" /></Link>
            ) : (
              <DialogTrigger asChild>
                <button type="button" className="service-cta">LEARN MORE <ArrowRight aria-hidden="true" /></button>
              </DialogTrigger>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
