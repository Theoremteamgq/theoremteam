import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { googleReviewUrl, reviewPlatforms, trustpilotProfileUrl } from "@/components/review-platforms-data";

const title = "Find & Review Theorem Team | Shopify Agency";
const description = "Find Theorem Team on Google, Trustpilot, Clutch, GoodFirms, TechBehemoths, and DesignRush. Explore our profiles, client reviews, and agency information.";
const url = "https://theoremteam.lovable.app/find-review-us";

export const Route = createFileRoute("/find-review-us")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: FindReviewUsPage,
});

function FindReviewUsPage() {
  return (
    <div className="theorem-page">
      <SiteNav />
      <main className="review-page">
        <header className="review-hero">
          <p className="about-hero-eyebrow">FIND &amp; REVIEW US</p>
          <h1>FIND THEOREM TEAM. HEAR IT FROM OUR CLIENTS.</h1>
          <p className="review-hero-copy">Explore our profiles across independent review and business platforms, see what clients have to say, and learn more about the work we do.</p>
          <p className="review-hero-note">Prefer to hear it directly from the source? Start with the platform that matters most to you.</p>
        </header>

        <section className="review-directory" aria-labelledby="review-platforms-heading">
          <h2 className="sr-only" id="review-platforms-heading">Independent review and business platforms</h2>
          <ul className="review-platform-grid">
            {reviewPlatforms.map((platform) => (
              <li key={platform.id}>
                <article className={`review-platform-card review-platform-${platform.id}`}>
                  <div className="review-platform-visual">
                    <img src={platform.logo} alt={`${platform.name} logo`} loading="lazy" decoding="async" />
                  </div>
                  <div className="review-platform-body">
                    <p className="review-platform-category">{platform.category}</p>
                    <h3>{platform.name}</h3>
                    <p className="review-platform-description">{platform.description}</p>
                    <div className="review-platform-actions">
                      <a href={platform.profileHref} target="_blank" rel="noreferrer" aria-label={`${platform.profileLabel} (opens in a new tab)`}>
                        {platform.profileLabel} <ArrowRight aria-hidden="true" />
                      </a>
                      {platform.reviewHref && (
                        <a href={platform.reviewHref} target="_blank" rel="noreferrer" aria-label={`Leave a review on ${platform.name} (opens in a new tab)`}>
                          LEAVE A REVIEW <ArrowRight aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section className="review-invitation" aria-labelledby="review-invitation-heading">
          <div className="review-invitation-panel">
            <div className="review-invitation-copy">
              <p className="about-hero-eyebrow">WORKED WITH US?</p>
              <h2 id="review-invitation-heading">YOUR EXPERIENCE CAN HELP THE NEXT BRAND.</h2>
              <p>If you&apos;ve worked with Theorem Team, we&apos;d love to hear about your experience. A genuine review helps other ecommerce brands make better decisions when choosing a Shopify partner.</p>
            </div>
            <div className="review-invitation-actions">
              <Button asChild variant="project" className="hero-cta">
                <a href={googleReviewUrl} target="_blank" rel="noreferrer">LEAVE A REVIEW <ArrowRight aria-hidden="true" /></a>
              </Button>
              <Button asChild variant="audit" className="hero-cta">
                <a href={trustpilotProfileUrl} target="_blank" rel="noreferrer">EXPLORE OUR REVIEWS <ArrowRight aria-hidden="true" /></a>
              </Button>
            </div>
            <p className="review-trust-message"><strong>NO SELECTIVE TESTIMONIAL WALLS.</strong><span>Find us where clients can review us independently.</span></p>
          </div>
        </section>

        <nav className="review-logo-strip" aria-label="Find Theorem Team on independent platforms">
          {reviewPlatforms.map((platform) => (
            <a key={platform.id} className={`review-strip-${platform.id}`} href={platform.profileHref} target="_blank" rel="noreferrer" aria-label={`Find Theorem Team on ${platform.name} (opens in a new tab)`}>
              <img src={platform.logo} alt={platform.name} loading="lazy" decoding="async" />
            </a>
          ))}
        </nav>

        <section className="final-cta-section review-final" aria-labelledby="review-final-heading">
          <div className="final-cta-panel">
            <p className="section-eyebrow">READY TO BUILD?</p>
            <h2 className="final-cta-heading" id="review-final-heading">SEE WHAT WE CAN BUILD TOGETHER.</h2>
            <p className="final-cta-copy">If you&apos;re looking for a Shopify team to build, optimize, or improve your ecommerce experience, let&apos;s talk.</p>
            <Button asChild variant="project" className="hero-cta final-cta-button">
              <Link to="/contact">BUILD WITH US <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
