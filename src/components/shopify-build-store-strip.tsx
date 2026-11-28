import { projectScreenshots } from "./project-screenshots";

export function ShopifyBuildStoreStrip({ ariaLabel = "Shopify stores we've designed" }: { ariaLabel?: string } = {}) {
  return (
    <section className="sbs" aria-label={ariaLabel}>
      <div className="sbs-track">
        {[0, 1].map((copy) => (
          <ul className="sbs-seq" key={copy} aria-hidden={copy === 1 || undefined}>
            {projectScreenshots.map((s) => (
              <li key={s.id}>
                <img src={s.src} alt={copy === 0 ? s.alt : ""} width={s.width} height={s.height} loading="eager" decoding="async" draggable={false} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
