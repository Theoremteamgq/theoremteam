import conversionBuddyLogo from "@/assets/conversion-buddy-logo.png.asset.json";
import observaLogo from "@/assets/observa-logo.png.asset.json";
import theoremLogo from "@/assets/theorem-team-logo.png.asset.json";

type EcosystemBrand = {
  name: string;
  description: string;
  action: string;
  href?: string;
  logo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  status?: string;
};

export const ecosystemBrands: EcosystemBrand[] = [
  {
    name: "Theorem Team",
    description: "The Shopify-focused ecommerce agency helping ambitious brands design, build, and optimize better digital experiences.",
    action: "YOU'RE ALREADY HERE →",
    logo: {
      src: theoremLogo.url,
      alt: "Theorem Team",
      width: 379,
      height: 128,
    },
  },
  {
    name: "Conversion Buddy",
    description: "A dedicated ecommerce growth brand focused on helping brands improve conversion, storefront performance, and growth.",
    action: "EXPLORE CONVERSION BUDDY →",
    href: "https://www.conversionbuddy.agency/",
    logo: {
      src: conversionBuddyLogo.url,
      alt: "Conversion Buddy",
      width: 412,
      height: 413,
    },
  },
  {
    name: "Observa",
    status: "UNDER DEVELOPMENT",
    description: "An ecommerce monitoring and alerting product designed to help Shopify merchants spot important changes across traffic, sales, conversion, and store performance.",
    action: "COMING SOON →",
    logo: {
      src: observaLogo.url,
      alt: "Observa",
      width: 366,
      height: 365,
    },
  },
];

export function EcosystemSection() {
  return (
    <section className="ecosystem-section" aria-labelledby="ecosystem-heading">
      <p className="about-hero-eyebrow">THE THEOREM TEAM ECOSYSTEM</p>
      <h2 id="ecosystem-heading" className="ecosystem-heading">THREE PRODUCTS.<br />ONE ECOSYSTEM.</h2>
      <p className="ecosystem-copy">Theorem Team is more than an agency. We’re building products and brands that solve real problems across ecommerce, conversion, and Shopify.</p>
      <ul className="ecosystem-grid" aria-label="Theorem Team ecosystem">
        {ecosystemBrands.map((brand) => (
          <li className="ecosystem-card" key={brand.name}>
            <div className="ecosystem-logo-slot">
              {brand.logo ? (
                <img
                  src={brand.logo.src}
                  alt={brand.logo.alt}
                  width={brand.logo.width}
                  height={brand.logo.height}
                  loading="lazy"
                  decoding="async"
                />
              ) : null}
            </div>
            <div className="ecosystem-card-heading">
              <h3>{brand.name}</h3>
              {brand.status ? <span className="ecosystem-status">{brand.status}</span> : null}
            </div>
            <p className="ecosystem-description">{brand.description}</p>
            {brand.href ? (
              <a
                className="ecosystem-action ecosystem-action-link"
                href={brand.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {brand.action}
              </a>
            ) : (
              <span className="ecosystem-action">{brand.action}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
