const steps = [
  { n: "01", title: "Understand Your Brand", body: "We start by understanding your brand, customers, goals, and what's currently getting in the way of growth." },
  { n: "02", title: "Build What Matters", body: "We turn the strategy into the right Shopify experience — from storefronts and landing pages to CRO, retention, and ecommerce technology." },
  { n: "03", title: "Keep Making It Better", body: "After launch, we look at what happens in the real world, identify opportunities, and optimize the experience for better performance." },
];

export function HowWeWorkSection() {
  return (
    <section className="how-we-work" aria-labelledby="how-we-work-heading">
      <p className="about-hero-eyebrow">HOW WE WORK</p>
      <h2 id="how-we-work-heading" className="how-heading">Three Steps.<br />One Better Shopify Experience.</h2>
      <p className="how-copy">Every project starts with understanding what your brand needs. We find the biggest opportunities, build the right solution, and keep improving the experience after launch.</p>
      <ol className="how-panel">
        {steps.map((s) => (
          <li key={s.n} className="how-step">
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
