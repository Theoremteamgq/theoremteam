import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronDown, Linkedin } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { FinalCtaSection } from "@/components/final-cta-section";
import { BlogCard } from "@/components/blog-card";
import { BlogNewsletterCard } from "@/components/blog-newsletter-card";
import { blogFeaturedImages1200 } from "@/components/blog-responsive-images";
import { BlogShare } from "@/components/blog-share";
import { Button } from "@/components/ui/button";
import { blogPosts, relatedBlogPosts, type BlogPost } from "@/components/blog-posts-data";
import { socialProfiles } from "@/components/social-profiles-data";
import { SITE_URL } from "@/lib/seo";
import founderPortrait from "@/assets/remilekun-editorial-halftone.png.asset.json";
import theoremLogo from "@/assets/theorem-team-logo.png.asset.json";

// The founder’s own profiles, as already shown on the Blog founder card.
const founderSocials = { X: "https://x.com/CaptainTheorem", LinkedIn: "https://www.linkedin.com/in/captaintheorem/" } as const;
const dateFormatter = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const XMark = () => <svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16"><path fill="currentColor" d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z" /></svg>;

function TocLinks({ post, active }: { post: BlogPost; active: string }) {
  return <ul>{post.headings.map((heading) => <li key={heading.id} className={heading.level === 3 ? "is-subheading" : undefined}>
    <a href={`#${heading.id}`} className={active === heading.id ? "is-active" : undefined}>{heading.text}</a>
  </li>)}</ul>;
}

function BlogTableOfContents({ post }: { post: BlogPost }) {
  const [active, setActive] = useState(post.headings[0]?.id ?? "");
  useEffect(() => {
    const update = () => {
      let current = post.headings[0]?.id ?? "";
      for (const heading of post.headings) {
        const element = document.getElementById(heading.id);
        if (element && element.getBoundingClientRect().top <= 180) current = heading.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [post.headings]);
  if (post.headings.length === 0) return null;
  return <>
    <aside className="blog-toc blog-toc-desktop"><nav aria-label="In this post"><p>IN THIS POST</p><TocLinks post={post} active={active} /></nav></aside>
    <details className="blog-toc-mobile"><summary>IN THIS POST <ChevronDown aria-hidden="true" /></summary><nav aria-label="In this post, mobile"><TocLinks post={post} active={active} /></nav></details>
  </>;
}

function ArticleNavigation({ post }: { post: BlogPost }) {
  const index = blogPosts.findIndex((candidate) => candidate.slug === post.slug);
  const previous = index > 0 ? blogPosts[index - 1] : undefined;
  const next = blogPosts[index + 1];
  return <nav className="blog-article-navigation" aria-label="More articles">
    {previous ? <Link to="/blog/$slug" params={{ slug: previous.slug }} className="is-previous"><ArrowLeft aria-hidden="true" /><span><small>PREVIOUS ARTICLE</small><strong>{previous.title}</strong></span></Link> : <span />}
    {next && <Link to="/blog/$slug" params={{ slug: next.slug }} className="is-next"><span><small>NEXT ARTICLE</small><strong>{next.title}</strong></span><ArrowRight aria-hidden="true" /></Link>}
  </nav>;
}

export function BlogArticleView({ post }: { post: BlogPost }) {
  const canonical = `${SITE_URL}/blog/${post.slug}`;
  const related = relatedBlogPosts(post);
  const responsiveImage = blogFeaturedImages1200[post.slug];
  return <div className="theorem-page">
    <SiteNav />
    <main className="blog-article-page">
      <article>
        <header className="blog-article-hero">
          <Link className="blog-back" to="/blog"><ArrowLeft aria-hidden="true" /> BACK TO BLOG</Link>
          <p className="section-eyebrow">{post.heroLabel ?? post.category}</p>
          <h1>{post.title}</h1>
          {post.intro && <p className="blog-article-intro">{post.intro}</p>}
          <div className="blog-article-meta">
            {post.authorRole
              ? <div className="blog-article-author-mark is-portrait"><img src={founderPortrait.url} alt={post.author} width={96} height={96} /></div>
              : <div className="blog-article-author-mark"><img src={theoremLogo.url} alt="" width={379} height={128} /></div>}
            <div className="blog-article-author"><span>Written by</span><strong>{post.author}</strong>{post.authorRole && <span>{post.authorRole}</span>}</div>
            <div className="blog-article-date"><time dateTime={post.publishDate}>{dateFormatter.format(new Date(`${post.publishDate}T00:00:00Z`))}</time><span>{post.readingTime} min read</span></div>
            <div className="blog-article-socials">
              <a href={post.authorRole ? founderSocials.X : socialProfiles.X} target="_blank" rel="noopener noreferrer" aria-label={`${post.author} on X`}><XMark /></a>
              <a href={post.authorRole ? founderSocials.LinkedIn : socialProfiles.LinkedIn} target="_blank" rel="noopener noreferrer" aria-label={`${post.author} on LinkedIn`}><Linkedin aria-hidden="true" /></a>
            </div>
          </div>
        </header>
        <figure className="blog-featured-image"><img src={post.featuredImage.src} srcSet={responsiveImage ? `${responsiveImage} 1200w, ${post.featuredImage.src} 2400w` : undefined} sizes="(max-width: 1100px) calc(100vw - 48px), 1074px" alt={post.featuredImage.alt} width={2400} height={1400} fetchPriority="high" decoding="async" /></figure>
        <div className={`blog-article-layout${post.headings.length === 0 ? " no-toc" : ""}`}>
          <BlogTableOfContents post={post} />
          <div className="blog-article-content" dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />
          <aside className="blog-article-sidebar">
            <section className="blog-founder-cta" aria-labelledby="blog-founder-cta-title">
              <img src={founderPortrait.url} alt="Remilekun Adeagbo" width={260} height={260} loading="lazy" />
              <p className="blog-sidebar-label">{post.authorRole ? "ABOUT THE FOUNDER" : "MEET THE FOUNDER"}</p>
              <h2>Remilekun Adeagbo</h2>
              <p className="blog-founder-cta-role">{post.authorRole ?? "Founder & Team Lead, Theorem Team"}</p>
              {post.authorRole && <div className="blog-founder-cta-socials">
                <a href={founderSocials.LinkedIn} target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true" /> LinkedIn</a>
                <a href={founderSocials.X} target="_blank" rel="noopener noreferrer"><XMark /> X</a>
              </div>}
              <hr />
              <h2 id="blog-founder-cta-title">{post.cta?.heading ?? "WANT US TO LOOK AT YOUR STORE?"}</h2>
              <p>{post.cta?.text ?? "We’ll look at your store, identify the biggest opportunities, and show you what we’d fix first."}</p>
              {post.cta
                ? <Button asChild variant="project"><Link to="/build-with-us">{post.cta.label} <ArrowRight aria-hidden="true" /></Link></Button>
                : <Button asChild variant="project"><Link to="/free-shopify-audit">GET YOUR FREE AUDIT <ArrowRight aria-hidden="true" /></Link></Button>}
            </section>
            <BlogNewsletterCard />
          </aside>
        </div>
        <BlogShare title={post.title} canonical={canonical} />
        <ArticleNavigation post={post} />
      </article>
      <section className="blog-related" aria-labelledby="blog-related-title">
        <p className="section-eyebrow">CONTINUE EXPLORING</p>
        <h2 id="blog-related-title">Keep <em>Reading.</em></h2>
        <ul className="blog-grid">{related.map((candidate) => <li key={candidate.slug}><BlogCard post={candidate} /></li>)}</ul>
      </section>
      <FinalCtaSection content={{ eyebrow: "GET STARTED", heading: "Ready To Build A Better Shopify Experience?", copy: "We’ll look at your store, identify the biggest opportunities, and show you what we’d fix first.", primaryLabel: "LET'S BUILD" }} />
    </main>
    <SiteFooter />
  </div>;
}
