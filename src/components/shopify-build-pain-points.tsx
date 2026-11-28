type PainVisualKind = "store" | "backlog" | "mobile" | "traffic" | "messages" | "offer";

export type PainPointsContent = {
  heading: readonly [string, string];
  intro: string;
  cards: readonly { title: readonly [string, string]; body: string; visual: PainVisualKind }[];
};

const defaultContent: PainPointsContent = {
  heading: ["New Shopify Store.", "Same Sales As Before."],
  intro: "A new Shopify store should do more than look better. It should make it easier for customers to buy, easier for your team to operate, and easier for your business to grow.",
  cards: [
    {
      title: ["Your Store Looks Better.", "But It Still Doesn't Sell."],
      body: "A redesign can improve the visuals without fixing the real problems. We look beyond aesthetics to find the friction stopping visitors from becoming customers.",
      visual: "store",
    },
    {
      title: ["Every New Idea Becomes", "Another Development Task."],
      body: "Theme changes, new sections, apps, custom features and fixes can quickly turn your store into a growing backlog. We build with a clear system so your Shopify experience can actually evolve.",
      visual: "backlog",
    },
    {
      title: ["Your Store Looks Great.", "Your Mobile Experience Doesn't."],
      body: "Heavy assets, unnecessary scripts and poorly structured experiences can slow customers down. We build performance into the experience from the start — especially where it matters most: mobile.",
      visual: "mobile",
    },
  ],
};

function Visual({ kind }: { kind: PainVisualKind }) {
  if (kind === "traffic" || kind === "messages" || kind === "offer") {
    return (
      <div className="sb-pain-visual" aria-hidden="true">
        <div className="sb-pain-window">
          <div className="sb-pain-bar"><i /><i /><i /><span>{kind === "traffic" ? "Campaign → Landing page" : kind === "messages" ? "Landing page sections" : "Landing page review"}</span></div>
          {kind === "traffic" && <div className="sb-pain-body"><div className="sb-pain-hero-block" /><div className="sb-pain-row"><b /><b /><b /></div><div className="sb-pain-metric"><span>Visitor attention</span><strong>→</strong></div></div>}
          {kind === "messages" && <div className="sb-pain-body"><div className="sb-pain-ticket-head"><span>Competing messages</span><strong>!</strong></div>{["Offer", "Products", "Reviews", "Navigation"].map((t) => <div className="sb-pain-ticket" key={t}><span>{t}</span><small>visible</small></div>)}</div>}
          {kind === "offer" && <div className="sb-pain-body"><div className="sb-pain-hero-block" />{["Offer", "Proof", "CTA"].map((t) => <div className="sb-pain-ticket" key={t}><span>{t}</span><small>check</small></div>)}</div>}
          <div className="sb-pain-flag">{kind === "traffic" ? "Next step unclear" : kind === "messages" ? "Too many choices" : "Make every element sell"}</div>
        </div>
      </div>
    );
  }
  return (
    <div className="sb-pain-visual" aria-hidden="true">
      <div className="sb-pain-window">
        <div className="sb-pain-bar"><i /><i /><i /><span>{kind === "store" ? "Storefront: new homepage" : kind === "backlog" ? "Theme backlog" : "Mobile: product page"}</span></div>
        {kind === "store" && (
          <div className="sb-pain-body">
            <div className="sb-pain-hero-block" />
            <div className="sb-pain-row"><b /><b /><b /></div>
            <div className="sb-pain-metric"><span>Conversion rate</span><strong>0.6%</strong><em>↓</em></div>
          </div>
        )}
        {kind === "backlog" && (
          <div className="sb-pain-body">
            <div className="sb-pain-ticket-head"><span>Pending tasks</span><strong>12</strong></div>
            {["New section", "App conflict", "Custom bundle", "Theme fixes"].map((t) => (
              <div className="sb-pain-ticket" key={t}><span>{t}</span><small>queued</small></div>
            ))}
          </div>
        )}
        {kind === "mobile" && (
          <div className="sb-pain-body sb-pain-mobile">
            <div><span>Load time</span><strong>5.8s</strong><small>mobile, 4G</small></div>
            <div className="sb-pain-phone"><div className="sb-pain-loader"><i /></div><b /><b /><b /></div>
            <ul><li>4 MB images</li><li>9 scripts</li><li>6 apps</li></ul>
          </div>
        )}
        <div className="sb-pain-flag">{kind === "store" ? "Looks great, sells the same" : kind === "backlog" ? "Still waiting" : "Visitor gone"}</div>
      </div>
    </div>
  );
}

export function ShopifyBuildPainPoints({ content = defaultContent }: { content?: PainPointsContent } = {}) {
  return (
    <section className="sb-pain" aria-labelledby="sb-pain-heading">
      <div className="sb-pain-inner">
        <p className="sb-pain-eyebrow">IS THIS YOU?</p>
        <h2 id="sb-pain-heading" className="sb-pain-heading">{content.heading[0]}<br />{content.heading[1]}</h2>
        <p className="sb-pain-intro">{content.intro}</p>
        <ul className="sb-pain-grid">
          {content.cards.map((c) => (
            <li className="sb-pain-card" key={c.visual}>
              <Visual kind={c.visual} />
              <h3>{c.title[0]}<br />{c.title[1]}</h3>
              <p>{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
