import { useEffect, useRef, useState } from "react";

const steps = [
  { n: "01", title: "Understand Your Brand", body: "We start by understanding your brand, customers, goals, and what's currently getting in the way of growth." },
  { n: "02", title: "Build What Matters", body: "We turn the strategy into the right Shopify experience — from storefronts and landing pages to CRO, retention, and ecommerce technology." },
  { n: "03", title: "Keep Making It Better", body: "After launch, we look at what happens in the real world, identify opportunities, and optimize the experience for better performance." },
];

export function HowWeWorkSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const update = () => {
      const items = listRef.current?.querySelectorAll<HTMLElement>(".how-step");
      if (!items) return;
      const mid = window.innerHeight * 0.55;
      let idx = 0;
      items.forEach((el, i) => { if (el.getBoundingClientRect().top < mid) idx = i; });
      setActive(idx);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return (
    <section className="how-we-work" aria-labelledby="how-we-work-heading">
      <p className="about-hero-eyebrow">HOW WE WORK</p>
      <h2 id="how-we-work-heading" className="how-heading">Three Steps.<br />One Better Shopify Experience.</h2>
      <p className="how-copy">Every project starts with understanding what your brand needs. We find the biggest opportunities, build the right solution, and keep improving the experience after launch.</p>
      <ol className="how-panel" ref={listRef}>
        {steps.map((s, i) => (
          <li key={s.n} className={`how-step${i === active ? " is-active" : ""}${i < active ? " is-done" : ""}`}>
            <span className="how-num" aria-hidden="true">{s.n}</span>
            <div className="how-text">
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
