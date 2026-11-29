import { Link } from "@tanstack/react-router";
import { projectScreenshots } from "./project-screenshots";
import candyLanding from "@/assets/2-kids-candy-landing-page.png.asset.json";
import { imageDimensions } from "@/lib/image-dimensions";

type Shot = { id: string; src: string; alt: string };

const shots: Shot[] = [
  { id: "candy", src: candyLanding.url, alt: "2 Kids Candy Store Shopify landing page" },
  ...projectScreenshots.map(({ id, src, alt }) => ({ id, src, alt })),
];

/** Five columns, each taking a rotated slice of the real project screenshots. */
const columns: Shot[][] = Array.from({ length: 5 }, (_, c) =>
  Array.from({ length: 4 }, (_, i) => shots[(c * 2 + i * 3) % shots.length]!),
);

export function LandingPagesHero() {
  return (
    <section className="lph" aria-labelledby="lph-title">
      <div className="lph-wall" aria-hidden="true">
        {columns.map((col, c) => (
          <div key={c} className={`lph-col lph-col-${c} ${c % 2 ? "lph-down" : "lph-up"}`}>
            <div className="lph-track">
              {[0, 1].map((copy) => (
                <div className="lph-seq" key={copy}>
                  {col.map((s, i) => (
                    <figure className="lph-shot" key={`${s.id}-${i}`}>
                      <img src={s.src} alt="" {...imageDimensions(s.src)} loading={c === 2 || c === 1 || c === 3 ? "eager" : "lazy"} decoding="async" draggable={false} />
                    </figure>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="lph-copy">
        <p className="lph-eyebrow">SHOPIFY LANDING PAGES</p>
        <h1 id="lph-title" className="lph-title">LANDING PAGES BUILT TO TURN TRAFFIC INTO CUSTOMERS.</h1>
        <p className="lph-text">We design and build conversion-focused Shopify landing pages around your offer, your audience, and the action you want customers to take.</p>
        <div className="lph-ctas">
          <Link to="/build-with-us" className="lph-btn lph-btn-primary">BUILD A LANDING PAGE <span aria-hidden="true">→</span></Link>
          <Link to="/case-studies" className="lph-btn lph-btn-secondary">VIEW OUR WORK <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
