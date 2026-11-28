import { projectScreenshots } from "./project-screenshots";

export function ShopifyBuildStoreStrip() {
  return (
    <section className="sbs" aria-label="Shopify stores we've designed">
      <div className="sbs-track">
        {[0, 1].map((copy) => (
          <ul className="sbs-seq" key={copy} aria-hidden={copy === 1 || undefined}>
            {projectScreenshots.map((s) => (
              <li key={s.id}>
                <img src={s.src} alt={copy === 0 ? s.alt : ""} width={s.width} height={s.height} loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
