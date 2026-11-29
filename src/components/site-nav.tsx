import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Bot, ChevronDown, LayoutTemplate, Menu, MousePointerClick, RefreshCcw, ShoppingBag, X, type LucideIcon } from "lucide-react";
import logoAsset from "@/assets/theorem-team-logo.png.asset.json";
import { featuredWork } from "@/components/featured-work-data";
import { imageDimensions } from "@/lib/image-dimensions";

type Service = { title: string; icon: LucideIcon; text: string; page?: "/shopify-build" | "/landing-pages" | "/ai-ecom" | "/services/retention" | "/services/cro" };
export const services: Service[] = [
  { title: "SHOPIFY BUILD", icon: ShoppingBag, text: "Design and development of high-performing Shopify stores.", page: "/shopify-build" },
  { title: "LANDING PAGES", icon: LayoutTemplate, text: "Conversion-focused pages built around your offer and traffic.", page: "/landing-pages" },
  { title: "AI ECOM", icon: Bot, text: "AI-powered systems and automation for ecommerce teams.", page: "/ai-ecom" },
  { title: "RETENTION", icon: RefreshCcw, text: "Systems designed to increase repeat purchases and customer value.", page: "/services/retention" },
  { title: "CRO", icon: MousePointerClick, text: "Find friction, fix conversion leaks, and improve revenue from existing traffic.", page: "/services/cro" },
];
const resources: { title: string; text: string; page?: "/roi-calculator" | "/case-studies" | "/blog" }[] = [
  { title: "CASE STUDIES", text: "Real project breakdowns and results.", page: "/case-studies" },
  { title: "BLOG", text: "Shopify, ecommerce, CRO and growth insights.", page: "/blog" },
  { title: "ROI CALCULATOR", text: "Estimate the potential impact of conversion improvements.", page: "/roi-calculator" },
];
const featured = featuredWork;

type MenuId = "services" | "resources" | null;

export function SiteNav() {
  const [open, setOpen] = useState<MenuId>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuId>(null);
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const hoverAt = useRef(0);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMobile(false); } };
    const onDown = (e: PointerEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, []);

  useEffect(() => {
    if (!mobile) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [mobile]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) { setMobile(false); setMobileSection(null); } };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const hover = (id: MenuId) => ({
    onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType !== "mouse") return; window.clearTimeout(closeTimer.current); setOpen((cur) => { if (cur !== id) hoverAt.current = Date.now(); return id; }); },
    onPointerLeave: (e: React.PointerEvent) => { if (e.pointerType !== "mouse") return; closeTimer.current = window.setTimeout(() => setOpen(null), 140); },
  });
  const toggle = (id: MenuId) => { if (Date.now() - hoverAt.current < 500) return; setOpen((cur) => (cur === id ? null : id)); };
  const close = () => { setOpen(null); setMobile(false); };

  return (
    <header ref={ref} className={`site-nav${scrolled ? " is-scrolled" : ""}`}>
      <nav className="nav-bar glass" aria-label="Main">
        <a className="brand" href="/" aria-label="Theorem Team home"><img className="brand-logo" src={logoAsset.url} alt="Theorem Team" width={379} height={128} /></a>
        <ul className="nav-links">
          <li {...hover("services")}>
            <button type="button" className="nav-item" aria-expanded={open === "services"} aria-controls="menu-services" onClick={() => toggle("services")}>Services <ChevronDown aria-hidden="true" /></button>
            <div id="menu-services" className="nav-panel glass mega" data-open={open === "services"} hidden={open !== "services"}>
              <div className="mega-list">
                <p className="nav-panel-label">SERVICES</p>
                <ul>
                  {services.map(({ title, icon: Icon, text, page }) => (
                    <li key={title}>{page ? (
                      <Link className="mega-item" to={page} onClick={close}><Icon aria-hidden="true" strokeWidth={1.6} /><span><strong>{title}</strong><small>{text}</small></span><ArrowRight className="nav-arrow" aria-hidden="true" /></Link>
                    ) : (
                      <a className="mega-item" href="/#services-heading" onClick={close}><Icon aria-hidden="true" strokeWidth={1.6} /><span><strong>{title}</strong><small>{text}</small></span><ArrowRight className="nav-arrow" aria-hidden="true" /></a>
                    )}</li>
                  ))}
                </ul>
              </div>
              <div className="mega-featured">
                <p className="nav-panel-label">FEATURED WORK</p>
                <div className="featured-grid">
                  {featured.map((p) => (
                    <Link className="featured-card" to="/case-studies/$slug" params={{ slug: p.slug }} onClick={close} key={p.slug}>
                      <img src={p.image} alt={p.name} {...imageDimensions(p.image)} loading="lazy" decoding="async" />
                      <span className="featured-meta"><em>{p.serviceLabel}</em><strong>{p.result}</strong><span>View case study <ArrowRight aria-hidden="true" /></span></span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </li>
          <li><Link className="nav-item" to="/pre-built-store" onClick={close}>Pre-Built Store <span className="nav-new">NEW</span></Link></li>
          <li><Link className="nav-item" to="/about">About</Link></li>
          <li {...hover("resources")}>
            <button type="button" className="nav-item" aria-expanded={open === "resources"} aria-controls="menu-resources" onClick={() => toggle("resources")}>Resources <ChevronDown aria-hidden="true" /></button>
            <div id="menu-resources" className="nav-panel glass compact" data-open={open === "resources"} hidden={open !== "resources"}>
              <p className="nav-panel-label">RESOURCES</p>
              <ul>
                {resources.map((r) => (
                  <li key={r.title}>{r.page ? (
                    <Link className="mega-item plain" to={r.page} onClick={close}><span><strong>{r.title}</strong><small>{r.text}</small></span><ArrowRight className="nav-arrow" aria-hidden="true" /></Link>
                  ) : (
                    <a className="mega-item plain" href="/#hero-heading" onClick={close}><span><strong>{r.title}</strong><small>{r.text}</small></span><ArrowRight className="nav-arrow" aria-hidden="true" /></a>
                  )}</li>
                ))}
              </ul>
            </div>
          </li>
        </ul>
        <Link to="/build-with-us" className="nav-cta">BUILD WITH US <ArrowRight aria-hidden="true" /></Link>
        <button type="button" className="nav-menu-btn" aria-expanded={mobile} aria-controls="mobile-menu" aria-label={mobile ? "Close menu" : "Open menu"} onClick={() => setMobile((m) => !m)}>{mobile ? <X /> : <Menu />}</button>
      </nav>

      {mobile && (
        <div id="mobile-menu" className="mobile-panel glass">
          <ul>
            <li>
              <button type="button" className="mobile-item" aria-expanded={mobileSection === "services"} onClick={() => setMobileSection((s) => (s === "services" ? null : "services"))}>Services <ChevronDown aria-hidden="true" /></button>
              {mobileSection === "services" && (
                <ul className="mobile-sub">
                  {services.map(({ title, icon: Icon, page }) => (<li key={title}>{page ? (
                    <Link to={page} onClick={close}><Icon aria-hidden="true" strokeWidth={1.6} />{title}</Link>
                  ) : (
                    <a href="/#services-heading" onClick={close}><Icon aria-hidden="true" strokeWidth={1.6} />{title}</a>
                  )}</li>))}
                </ul>
              )}
            </li>
            <li><Link className="mobile-item" to="/pre-built-store" onClick={close}>Pre-Built Store <span className="nav-new">NEW</span></Link></li>
            <li><Link className="mobile-item" to="/about" onClick={close}>About</Link></li>
            <li>
              <button type="button" className="mobile-item" aria-expanded={mobileSection === "resources"} onClick={() => setMobileSection((s) => (s === "resources" ? null : "resources"))}>Resources <ChevronDown aria-hidden="true" /></button>
              {mobileSection === "resources" && (
                <ul className="mobile-sub">{resources.map((r) => (<li key={r.title}>{r.page ? <Link to={r.page} onClick={close}>{r.title}</Link> : <a href="/#hero-heading" onClick={close}>{r.title}</a>}</li>))}</ul>
              )}
            </li>
          </ul>
          <Link to="/build-with-us" className="nav-cta mobile-cta" onClick={() => setMobile(false)}>BUILD WITH US <ArrowRight aria-hidden="true" /></Link>
        </div>
      )}
    </header>
  );
}
