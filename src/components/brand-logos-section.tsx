import { clientLogos } from "@/components/client-logos-data";
import { imageDimensions } from "@/lib/image-dimensions";

/** Owner-supplied client brand marks only. The section stays hidden while the list is empty. */
export function BrandLogosSection() {
  if (clientLogos.length === 0) return null;

  return (
    <section className="sb-brands" aria-labelledby="sb-brands-heading">
      <div className="sb-brands-inner">
        <p className="sb-brands-eyebrow">SHOPIFY BRANDS WE'VE BUILT FOR</p>
        <h2 id="sb-brands-heading" className="sb-brands-heading">TRUSTED BY AMBITIOUS<br />ECOMMERCE BRANDS</h2>
        <ul className="sb-brands-grid">
          {clientLogos.map((logo) => (
            <li key={logo.name}><img src={logo.src} alt={logo.name} {...imageDimensions(logo.src)} loading="lazy" decoding="async" /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
