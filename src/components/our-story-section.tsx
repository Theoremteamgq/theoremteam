import founderPortrait from "@/assets/remilekun-editorial-halftone.png.asset.json";
import { companyOrigin } from "./about-theorem-data";

export function OurStorySection() {
  return (
    <section className="our-story" aria-labelledby="our-story-heading">
      <p className="about-hero-eyebrow our-story-eyebrow">OUR STORY</p>
      <h2 id="our-story-heading" className="our-story-heading story-reveal">WE STARTED WITH SHOPIFY.<br />WE&apos;RE BUILDING MUCH MORE.</h2>
      <div className="our-story-grid">
        <div className="our-story-panel story-reveal">
          <p>Theorem Team was founded in {companyOrigin.founded} by {companyOrigin.founder} with a simple ambition: to build better ecommerce experiences for brands that want to grow.</p>
          <p>We started with Shopify — designing and building stores, landing pages, and digital experiences for ecommerce brands. Over time, the work expanded. We began working deeper across conversion optimization, retention, ecommerce technology, and AI-powered systems.</p>
          <p>Today, Theorem Team brings those disciplines together to help ambitious brands build, improve, and scale better commerce experiences.</p>
          <p className="our-story-sign">— {companyOrigin.founder}, Founder</p>
        </div>
        <div className="our-story-photo story-reveal">
          <img src={founderPortrait.url} alt="Remilekun Adeagbo, founder of Theorem Team, in a black-and-cream editorial halftone portrait" width={1254} height={1254} loading="lazy" decoding="async" />
        </div>
      </div>
      <p className="our-story-closing story-reveal">WE&apos;RE NOT JUST BUILDING STORES.<br />WE&apos;RE BUILDING WHAT COMES NEXT.</p>
    </section>
  );
}
