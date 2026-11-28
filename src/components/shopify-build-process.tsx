import { useEffect, useRef, useState } from "react";
const steps = [
  { n: "01", title: "Discover & Strategize", body: "We start by understanding your brand, customers, products, and growth goals before touching the design.", items: ["Business & Goal Review", "Customer & Audience Research", "Store Audit", "Competitor Analysis", "Sitemap & Store Structure"], visual: "sitemap" },
  { n: "02", title: "UX & Store Architecture", body: "We turn the strategy into a clear storefront experience that helps customers find what they need and move naturally toward purchase.", items: ["Information Architecture", "Navigation", "User Experience", "Conversion Strategy", "Mobile Experience", "Page Structure"], visual: "wireframe" },
  { n: "03", title: "Design & Development", body: "We design and build the storefront around your brand — from custom sections and responsive layouts to Shopify functionality and integrations.", items: ["UI Design", "Custom Shopify Development", "Theme Development", "Custom Sections", "App & Integration Setup", "Responsive Development"], visual: "design" },
  { n: "04", title: "Test, Launch & Optimize", body: "Before launch, we test the experience across devices, fix the details that matter, and make sure the store is ready for real customers.", items: ["Mobile Testing", "Performance Testing", "Conversion QA", "Cross-Browser Testing", "Analytics Setup", "Launch Support"], visual: "qa" },
] as const;

function Visual({ kind }: { kind: (typeof steps)[number]["visual"] }) {
  if (kind === "sitemap")
    return (
      <div className="sb-proc-visual sb-proc-sitemap" aria-hidden="true">
        <span className="is-root">Home</span>
        <div><span>Collections</span><span>About</span><span>Support</span></div>
        <div><span>Product</span><span>Cart</span><span>Checkout</span></div>
      </div>
    );
  if (kind === "wireframe")
    return (
      <div className="sb-proc-visual sb-proc-wire" aria-hidden="true">
        <b className="is-nav" /><b className="is-hero" /><div><b /><b /><b /></div><b className="is-cta" />
      </div>
    );
  if (kind === "design")
    return (
      <div className="sb-proc-visual sb-proc-design" aria-hidden="true">
        <div className="is-wire"><b /><b /><b /></div>
        <span>→</span>
        <div className="is-final"><b /><b /><em>Add to cart</em></div>
      </div>
    );
  return (
    <div className="sb-proc-visual sb-proc-qa" aria-hidden="true">
      {["Mobile", "Speed", "Checkout", "Analytics"].map((c) => <p key={c}><span>✓</span>{c}</p>)}
      <em>Ready to launch</em>
    </div>
  );
}

export function ShopifyBuildProcess() {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const onScroll = () => {
      const cards = Array.from(list.querySelectorAll<HTMLElement>(".sb-proc-step"));
      let idx = 0;
      cards.forEach((c, i) => { if (c.getBoundingClientRect().top <= window.innerHeight * 0.45) idx = i; });
      setActive(idx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <section className="sb-proc" aria-labelledby="sb-proc-heading">
      <div className="sb-proc-inner">
        <header className="sb-proc-head">
          <p className="sb-proc-eyebrow">OUR PROCESS</p>
          <h2 id="sb-proc-heading">From First Idea<br />To Shopify Store That Sells.</h2>
          <p>Every Shopify build starts with understanding the business behind the store. We plan the experience, build it properly, and make sure every important detail is ready before launch.</p>
        </header>
        <ol className="sb-proc-list" ref={listRef}>
          <li className="sb-proc-track" aria-hidden="true">
            <span className="sb-proc-dot" key={active}>{steps[active]?.n}</span>
          </li>
          {steps.map((s, i) => (
            <li className="sb-proc-step" key={s.n} style={{ ["--i" as string]: i }}>
              <article className="sb-proc-card">
                <div className="sb-proc-copy">
                  <span className="sb-proc-tag">STEP {s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <p className="sb-proc-label">WHAT WE COVER</p>
                  <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
                <Visual kind={s.visual} />
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
