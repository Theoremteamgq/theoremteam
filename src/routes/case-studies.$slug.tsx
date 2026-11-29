import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { FinalCtaSection } from "@/components/final-cta-section";
import { getCaseStudy, type CaseStudyService } from "@/components/case-studies-data";
import shopifyLogo from "@/assets/platform-shopify.webp.asset.json";
import { createCaseStudySchema, createSeoHead } from "@/lib/seo";
import { getCaseStudyShareImage } from "@/lib/seo-share-images";
import { imageDimensions } from "@/lib/image-dimensions";

const caseStudyServicePaths = {
  SHOPIFY: "/shopify-build",
  CRO: "/services/cro",
  "LANDING PAGES": "/landing-pages",
  RETENTION: "/services/retention",
  "APP DEVELOPMENT": "/shopify-build",
} as const satisfies Record<CaseStudyService, string>;

export const Route = createFileRoute("/case-studies/$slug")({
  loader: ({ params }) => {
    const data = getCaseStudy(params.slug);
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Case study not found | Theorem Team" }, { name: "robots", content: "noindex" }] };
    const c = loaderData.study;
    const path = `/case-studies/${c.slug}`;
    const image = getCaseStudyShareImage(c.slug);
    const servicePath = caseStudyServicePaths[c.service];
    return createSeoHead({
      title: `${c.title} | Theorem Team`,
      description: c.summary,
      path,
      ...(image ? { image } : {}),
      type: "article",
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Case Studies", path: "/case-studies" }, { name: c.name, path }],
      schemas: [createCaseStudySchema({
        title: c.title,
        description: c.summary,
        path,
        ...(image ? { image } : {}),
        clientName: c.name,
        serviceName: c.serviceLabel,
        servicePath,
      })],
    });
  },
  notFoundComponent: () => (
    <div className="theorem-page"><SiteNav /><main className="csd-page"><section className="csd-empty"><h1>CASE STUDY NOT FOUND.</h1><Link className="csd-link" to="/case-studies">VIEW ALL CASE STUDIES <ArrowRight aria-hidden="true" /></Link></section></main><SiteFooter /></div>
  ),
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { study: c, previous, next } = Route.useLoaderData();
  const stepsRef = useRef<HTMLOListElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  useEffect(() => {
    const update = () => {
      const panel = stepsRef.current;
      if (!panel) return;
      const count = panel.querySelectorAll<HTMLElement>("li").length;
      if (count === 0) return;
      const rect = panel.getBoundingClientRect();
      const progress = (window.innerHeight * 0.55 - rect.top) / rect.height;
      const clamped = Math.min(1, Math.max(0, progress));
      setActiveStep(Math.min(count - 1, Math.floor(clamped * count)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  const details: [string, string][] = [["CLIENT", c.name], ["INDUSTRY", c.category], ["SERVICE", c.serviceLabel], ["PLATFORM", c.platform], ["LOCATION", c.location]];
  return (
    <div className="theorem-page">
      <SiteNav />
      <main className="csd-page">
        <section className="csd-hero">
          <div className="csd-hero-copy">
            <p className="about-hero-eyebrow">{c.category.toUpperCase()} · {c.serviceLabel.toUpperCase()}</p>
            <h1>{c.title}</h1>
            <p className="csd-summary">{c.summary}</p>
            <div className="csd-metrics-panel">
              {c.metrics.map((m) => (<div key={m.label}>{m.badges ? <span className="csd-badges">{m.badges.map((b) => (<img key={b.alt} src={b.src} alt={b.alt} {...imageDimensions(b.src)} />))}</span> : <strong>{m.value}</strong>}<span>{m.label}</span></div>))}
            </div>
            <div className="csd-hero-row">
              <Link className="csd-btn" to="/contact">START YOUR PROJECT <ArrowRight aria-hidden="true" /></Link>
              <span className="csd-meta">{c.service} · {c.category.toUpperCase()}</span>
            </div>
          </div>
          <div className="csd-hero-image"><img src={c.image} alt={c.imageAlt} width={c.imageWidth} height={c.imageHeight} loading="eager" fetchPriority="high" decoding="async" /></div>
        </section>

        <section className="csd-client" aria-label="Client">
          <p>{c.summary}</p>
          <div className="csd-client-card">
            <img src={c.logo} alt={`${c.name} logo`} width={c.logoWidth} height={c.logoHeight} loading="lazy" decoding="async" />
            <strong>{c.name}</strong>
            <span>Powered by Theorem Team</span>
          </div>
        </section>

        <section className="csd-challenge" aria-labelledby="csd-challenge-heading">
          <p className="about-hero-eyebrow">THE CHALLENGE</p>
          <h2 id="csd-challenge-heading">{c.challengeHeading}</h2>
          <div className="csd-challenge-copy">{c.challenge.map((t) => <p key={t}>{t}</p>)}</div>
        </section>

        <section className="csd-approach" aria-labelledby="csd-approach-heading">
          <p className="about-hero-eyebrow">THE APPROACH</p>
          <h2 id="csd-approach-heading">{c.approachHeading}</h2>
          <ol className="csd-steps" ref={stepsRef}>
            {c.approach.map((step, i) => (
              <li key={step.title} className={`${i === activeStep ? "is-active" : ""}${i < activeStep ? " is-done" : ""}`}>
                <span className="csd-step-num">{String(i + 1).padStart(2, "0")}</span>
                <div><h3>{step.title}</h3><p>{step.text}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="csd-results" aria-labelledby="csd-results-heading">
          <p className="about-hero-eyebrow">THE RESULTS</p>
          <h2 id="csd-results-heading">WHAT MOVED.</h2>
          <div className={`csd-results-grid${c.metrics.length === 1 ? " is-single" : ""}`}>
            {c.metrics.map((m) => (<div key={m.label} className="csd-result-card">{m.badges ? <span className="csd-badges">{m.badges.map((b) => (<img key={b.alt} src={b.src} alt={b.alt} {...imageDimensions(b.src)} />))}</span> : <strong>{m.value}</strong>}<span>{m.label}</span></div>))}
          </div>
          <p className="csd-result-text">{c.resultText}</p>
        </section>

        <section className={`csd-details${c.tools?.length ? " has-tools" : ""}`} aria-label="Project details">
          {details.map(([k, v]) => (<div key={k}><span>{k}</span>{k === "PLATFORM" && v.toLowerCase() === "shopify" ? <img className="csd-detail-logo" src={shopifyLogo.url} alt="Shopify logo" width={800} height={228} /> : k === "SERVICE" ? <strong><Link className="text-foreground no-underline hover:underline" to={caseStudyServicePaths[c.service]}>{v}</Link></strong> : <strong>{v}</strong>}</div>))}
          {c.tools?.length ? (<div><span>BUILT WITH</span><div className="csd-detail-tools">{c.tools.map((t) => (<img key={t.name} src={t.src} alt={t.name} {...imageDimensions(t.src)} />))}</div></div>) : null}
        </section>

        <nav className="csd-nav" aria-label="More case studies">
          {previous ? <Link to="/case-studies/$slug" params={{ slug: previous.slug }}><ArrowLeft aria-hidden="true" /><span><small>PREVIOUS CASE STUDY</small>{previous.name}</span></Link> : <span />}
          {next ? <Link to="/case-studies/$slug" params={{ slug: next.slug }} className="is-next"><span><small>NEXT CASE STUDY</small>{next.name}</span><ArrowRight aria-hidden="true" /></Link> : <span />}
          <Link className="csd-link csd-all" to="/case-studies">VIEW ALL CASE STUDIES <ArrowRight aria-hidden="true" /></Link>
        </nav>
      </main>
      <FinalCtaSection />
      <SiteFooter />
    </div>
  );
}
