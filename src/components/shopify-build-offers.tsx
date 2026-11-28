type VisualKind = "scratch" | "custom" | "flex" | "redesign" | "plus" | "headless";

const offers: { cat: string; title: string; body: string; incl: string; v: VisualKind }[] = [
  { cat: "NEW STORES", title: "Shopify Stores Built From Scratch", body: "A complete Shopify storefront built around your brand, products, customers, and growth goals — from structure and UX to development and launch.", incl: "Custom storefront design, Shopify development, responsive layouts and launch-ready setup.", v: "scratch" },
  { cat: "CUSTOM SHOPIFY", title: "Stores Built Around Your Brand", body: "A custom Shopify experience designed to look, feel, and function differently from an off-the-shelf theme.", incl: "Custom sections, branded layouts, theme customization and flexible storefront components.", v: "custom" },
  { cat: "SHOPIFY 2.0", title: "Flexible Stores Your Team Can Manage", body: "We build Shopify 2.0 storefronts with flexible sections and templates so your team can make updates without depending on a developer for everything.", incl: "Reusable sections, flexible templates, metafields and clean theme architecture.", v: "flex" },
  { cat: "STORE REDESIGN", title: "A Better Store Without Starting Over", body: "Already have a Shopify store? We redesign the experience while protecting what already works and improving what doesn't.", incl: "UX review, visual redesign, theme improvements and structured migration planning.", v: "redesign" },
  { cat: "SHOPIFY PLUS", title: "Shopify Stores Built To Scale", body: "For growing brands that need a more sophisticated storefront, we build scalable Shopify experiences around larger catalogs, complex requirements and growing teams.", incl: "Advanced storefront architecture, custom functionality, scalable templates and technical implementation.", v: "plus" },
  { cat: "HEADLESS & CUSTOM", title: "Shopify With More Freedom", body: "When a standard Shopify storefront isn't enough, we can build a more customized experience while keeping Shopify at the center of your commerce stack.", incl: "Custom storefront experiences, Shopify integration, structured content and tailored development.", v: "headless" },
];

function Visual({ v }: { v: VisualKind }) {
  const inner = (() => {
    switch (v) {
      case "scratch":
        return (<div className="sbo-split"><div className="is-wire"><b /><b /><b /></div><span>→</span><div className="is-final"><b /><b /><em>Shop now</em></div></div>);
      case "custom":
        return (<><p className="sbo-cap">Theme editor · Custom sections</p>{["Brand hero", "Story block", "Product spotlight"].map((t, i) => <p className={`sbo-row${i === 1 ? " is-on" : ""}`} key={t}><span>⋮⋮</span>{t}</p>)}</>);
      case "flex":
        return (<><p className="sbo-cap">Template · Product page</p><div className="sbo-chips">{["Gallery", "Reviews", "FAQ", "Bundle", "+ Add section"].map((t) => <span key={t} className={t.startsWith("+") ? "is-add" : ""}>{t}</span>)}</div><p className="sbo-meta">metafield: product.ingredients ✓</p></>);
      case "redesign":
        return (<div className="sbo-split"><div className="is-old"><b /><b /><b /><small>Before</small></div><span>→</span><div className="is-final"><b /><b /><small>After</small></div></div>);
      case "plus":
        return (<div className="sbo-arch"><span className="is-core">Shopify Plus</span><div><span>Catalog</span><span>Markets</span><span>B2B</span></div><div><span>Templates</span><span>Checkout</span><span>Apps</span></div></div>);
      case "headless":
        return (<div className="sbo-arch"><div><span>Storefront</span><span>CMS</span></div><span className="is-link">⇅ API</span><span className="is-core">Shopify Commerce</span></div>);
    }
  })();
  return <div className="sbo-visual" aria-hidden="true"><div className="sbo-window">{inner}</div></div>;
}

export function ShopifyBuildOffers() {
  return (
    <section className="sbo" aria-labelledby="sbo-heading">
      <div className="sbo-inner">
        <header className="sbo-head">
          <p className="sbo-eyebrow">WHAT WE OFFER</p>
          <h2 id="sbo-heading">Six Types Of Shopify Builds<br />We Do Most.</h2>
          <p>Different brands need different Shopify experiences. We build around the stage you're at, what you're selling, and what your store needs to perform.</p>
        </header>
        <ul className="sbo-grid">
          {offers.map((o) => (
            <li className="sbo-card" key={o.cat}>
              <div className="sbo-top">
                <Visual v={o.v} />
                <span className="sbo-cat">{o.cat}</span>
                <h3>{o.title}</h3>
                <p>{o.body}</p>
              </div>
              <div className="sbo-incl"><span>WHAT'S INCLUDED</span><strong>{o.incl}</strong></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
