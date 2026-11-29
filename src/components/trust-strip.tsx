import { Star } from "lucide-react";
import googleAsset from "@/assets/trust-google.svg.asset.json";
import trustpilotAsset from "@/assets/trust-trustpilot.svg.asset.json";
import clutchAsset from "@/assets/trust-clutch.png.asset.json";
import shopifyAsset from "@/assets/trust-shopify-lockup.png.asset.json";
import techBehemothsAsset from "@/assets/trust-techbehemoths-logo.png.asset.json";
import { imageDimensions } from "@/lib/image-dimensions";

type TrustItem = { id: string; name: string; logo: string; label: string; stars?: boolean };

const items: TrustItem[] = [
  { id: "google", name: "Google", logo: googleAsset.url, label: "Reviews", stars: true },
  { id: "trustpilot", name: "Trustpilot", logo: trustpilotAsset.url, label: "Reviews", stars: true },
  { id: "clutch", name: "Clutch", logo: clutchAsset.url, label: "Reviews", stars: true },
  { id: "shopify", name: "Shopify", logo: shopifyAsset.url, label: "Certified Partners" },
  { id: "techbehemoths", name: "TechBehemoths", logo: techBehemothsAsset.url, label: "Review", stars: true },
];

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Verified credibility">
      <ul className="trust-strip-list">
        {items.map((item) => (
          <li key={item.id} className="trust-item">
            <img className={`trust-logo trust-logo-${item.id}`} src={item.logo} alt={item.name} {...imageDimensions(item.logo)} loading="lazy" decoding="async" />
            <p className="trust-label">
              <span>{item.label}</span>
              {item.stars && (
                <span className="trust-stars" aria-label="five stars">
                  {Array.from({ length: 5 }, (_, i) => <Star key={i} aria-hidden="true" />)}
                </span>
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
