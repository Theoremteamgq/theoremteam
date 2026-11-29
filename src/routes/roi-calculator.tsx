import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { RoiCalculator } from "@/components/roi-calculator";
import { FinalCtaSection } from "@/components/final-cta-section";
import { createSeoHead, ORGANIZATION_ID, SITE_URL } from "@/lib/seo";

const title = "Shopify ROI Calculator | Calculate Ecommerce Revenue Potential | Theorem Team";
const description = "Use Theorem Team's free Shopify ROI Calculator to estimate potential revenue changes from improving conversion rate and average order value.";
export const Route = createFileRoute("/roi-calculator")({
  head: () => createSeoHead({
    title,
    description,
    path: "/roi-calculator",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "ROI Calculator", path: "/roi-calculator" }],
    mainEntityId: `${SITE_URL}/roi-calculator#application`,
    schemas: [{
      "@type": "WebApplication",
      "@id": `${SITE_URL}/roi-calculator#application`,
      "name": "Shopify ROI Calculator",
      "url": `${SITE_URL}/roi-calculator`,
      "description": description,
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Any",
      "isAccessibleForFree": true,
      "provider": { "@id": ORGANIZATION_ID },
    }],
  }),
  component: RoiCalculatorPage,
});

const benchmarks = [
  { value: "1.5%", label: "SHOPIFY AVERAGE CR" },
  { value: "50–100%", label: "TYPICAL CRO CLIENT UPLIFT" },
  { value: "3.5%", label: "TOP 10% SHOPIFY CR" },
];

const contextPoints = [
  { title: "CONVERSION", copy: "Turn more existing visitors into customers." },
  { title: "AOV", copy: "Increase the value generated from each order." },
  { title: "RETENTION", copy: "Create more value from customers you've already acquired." },
];

function RoiCalculatorPage() {
  return (
    <div className="theorem-page">
      <SiteNav />
      <main className="roi-page">
        <header className="roi-hero">
          <p className="about-hero-eyebrow">FREE TOOL</p>
          <h1>THE SHOPIFY ROI CALCULATOR.</h1>
          <p className="roi-hero-copy">Put your numbers in. See what could happen with a better conversion rate and average order value.</p>
          <dl className="roi-benchmarks" aria-label="Shopify conversion benchmarks">
            {benchmarks.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
          </dl>
          <p className="roi-disclaimer">Benchmarks are directional and individual results vary.</p>
        </header>

        <section className="roi-calculator-section" aria-label="Interactive Shopify ROI calculator">
          <RoiCalculator />
        </section>

        <section className="roi-context" aria-labelledby="roi-context-heading">
          <p className="about-hero-eyebrow">WHY THIS MATTERS</p>
          <h2 id="roi-context-heading">SMALL CHANGES CAN CREATE A BIG DIFFERENCE.</h2>
          <p className="roi-context-copy">A better conversion rate doesn't require doubling your traffic. Improving the experience for the people already visiting your store can create meaningful revenue upside.</p>
          <ul>
            {contextPoints.map(point => <li key={point.title}><h3>{point.title}</h3><p>{point.copy}</p></li>)}
          </ul>
        </section>

        <FinalCtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}
