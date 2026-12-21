import { describe, it, expect } from "vitest";
import { createHash } from "node:crypto";
import { blogArticles } from "@/components/blog-articles-data";
import { authoredBlogArticles, blogReadingTime } from "@/components/blog-authored-articles";
import { blogPosts, blogFilters, filterBlogPosts, getBlogPost, relatedBlogPosts } from "@/components/blog-posts-data";

function normalizedText(html: string) {
  const document = new DOMParser().parseFromString(html, "text/html");
  return (document.body.textContent ?? "").replace(/\s+/g, " ").trim();
}

describe("blog migration", () => {
  it("lists all 22 articles with unique internal routes", () => {
    expect(blogArticles).toHaveLength(21);
    expect(blogPosts).toHaveLength(22);
    expect(new Set(blogPosts.map((post) => post.slug)).size).toBe(22);
    blogPosts.forEach((post) => {
      expect(getBlogPost(post.slug)?.title).toBe(post.title);
      expect(post.slug).not.toContain("blogandresources");
      expect(post.featuredImage.src).toContain("/__l5e/assets-v1/");
      expect(post.featuredImage.shareSrc).toContain("/__l5e/assets-v1/");
    });
  });

  it("preserves every article's source words exactly", () => {
    blogArticles.forEach((post) => {
      const hash = createHash("sha256").update(normalizedText(post.bodyHtml)).digest("hex");
      expect(hash, post.slug).toBe(post.sourceTextHash);
    });
  });

  it("preserves source content structure and links", () => {
    blogArticles.forEach((post) => {
      const document = new DOMParser().parseFromString(post.bodyHtml, "text/html");
      for (const tag of ["h3", "h4", "p", "ul", "ol", "li", "blockquote", "table", "tr", "th", "td", "a", "img", "hr", "br"] as const) {
        expect(document.querySelectorAll(tag).length, `${post.slug}: ${tag}`).toBe(post.sourceCounts[tag]);
      }
      expect(document.querySelectorAll("h1")).toHaveLength(0);
      expect(document.querySelectorAll("h2")).toHaveLength(post.sourceCounts.h1 + post.sourceCounts.h2);
      expect(document.querySelectorAll("script, iframe, [onclick], [onerror]")).toHaveLength(0);
      const links = Array.from(document.querySelectorAll("a")).map((link) => link.getAttribute("href"));
      expect(links, post.slug).toEqual(post.sourceLinks.map((href) => {
        const match = href.match(/^https?:\/\/(?:www\.)?theoremteam\.net\/blogandresources\/([^/?#]+)/);
        return match ? `/blog/${match[1]}` : href;
      }));
    });
  });

  it("uses exact source metadata and generates a table of contents from real headings", () => {
    blogArticles.forEach((post) => {
      expect(post.title.length).toBeGreaterThan(10);
      expect(post.seoTitle).toBe(post.title);
      expect(post.description.length).toBeGreaterThan(30);
      expect(post.author).toBe("Theorem Team");
      expect(post.publishDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      const document = new DOMParser().parseFromString(post.bodyHtml, "text/html");
      expect(post.headings).toHaveLength(document.querySelectorAll("h2, h3").length);
      post.headings.forEach((heading) => expect(document.getElementById(heading.id)?.textContent?.replace(/\s+/g, " ").trim()).toBe(heading.text));
    });
  });

  it("returns three real related articles without repeating the current post", () => {
    blogPosts.forEach((post) => {
      const related = relatedBlogPosts(post);
      expect(related).toHaveLength(3);
      expect(new Set(related.map((candidate) => candidate.slug)).size).toBe(3);
      expect(related.some((candidate) => candidate.slug === post.slug)).toBe(false);
    });
  });
});

describe("blog filters", () => {
  it("every article belongs to exactly one topic", () => {
    const sum = blogFilters.filter((filter) => filter.id !== "all").reduce((total, filter) => total + filterBlogPosts(filter.id).length, 0);
    expect(sum).toBe(22);
    expect(filterBlogPosts("awards")).toHaveLength(6);
    expect(filterBlogPosts("nonsense")).toHaveLength(22);
  });

  it("uses 2027 throughout every Shopify article's displayed content", () => {
    const content = filterBlogPosts("shopify").flatMap((post) => [
      post.title,
      post.seoTitle,
      post.description,
      post.bodyHtml,
      post.featuredImage.alt,
      ...post.tags,
      ...post.headings.map((heading) => heading.text),
    ]);
    // The landing page article names the real 2026 TechBehemoths award year in the owner's own words.
    const awardYear = "our 2026 recognition in E-Commerce Development, Web Design, and WordPress";
    expect(content.filter((value) => value.replace(awardYear, "").includes("2026"))).toEqual([]);
    expect(getBlogPost("best-shopify-landing-page-agency")?.title).toBe("The Best Shopify Landing Page Agencies in 2027 (And What to Look For)");
    expect(getBlogPost("why-theorem-team-is-becoming-africas-leading-shopify-agency-in-2026")?.title).toBe("Why Theorem Team Is Becoming Africa’s Leading Shopify Agency in 2027");
  });

  it("shows the owner's revised landing page agency article", () => {
    const article = getBlogPost("best-shopify-landing-page-agency");
    expect(article?.headings.map((heading) => heading.text)).toEqual([
      "Why a High-Converting Shopify Landing Page Is Non-Negotiable",
      "What Makes a Great Shopify Landing Page Agency?",
      "Shopify Landing Page Agencies Worth Considering",
      "Why Brands Choose Theorem Team for Shopify Landing Pages",
      "How We Approach Shopify Landing Page Projects",
      "Want a Free Shopify Landing Page Audit?",
    ]);
    expect(article?.bodyHtml).toContain('<a href="/free-shopify-audit">GET YOUR FREE SHOPIFY AUDIT →</a>');
    expect(article?.bodyHtml).toContain("<strong>05. Review and Refinement</strong> – We review the finished experience, address feedback, and prepare the page for launch.");
    for (const removed of ["+48% Conversion Rate", "+2.3x AOV", "6 Industry Awards", "Over 70% of Shopify traffic", "meetings-eu1.hubspot.com"]) {
      expect(article?.bodyHtml).not.toContain(removed);
    }
  });
});

describe("2026 TechBehemoths awards article", () => {
  const slug = "theorem-team-techbehemoths-awards-third-consecutive-year-2026";
  const article = authoredBlogArticles.find((item) => item.slug === slug)!;
  const body = () => new DOMParser().parseFromString(article.bodyHtml, "text/html");

  it("is published at the supplied address with the supplied title, author, date and metadata", () => {
    expect(getBlogPost(slug)?.title).toBe("Theorem Team Wins TechBehemoths Awards for the Third Consecutive Year Across Three Categories");
    expect(blogPosts[0]?.slug).toBe(slug);
    expect(article.author).toBe("Remilekun Adeagbo");
    expect(article.authorRole).toBe("Founder & Team Lead, Theorem Team");
    expect(article.publishDate).toBe("2026-12-22");
    expect(article.heroLabel).toBe("AWARDS");
    expect(article.seoTitle).toBe("Theorem Team Wins TechBehemoths Awards 2026 — Third Consecutive Year");
    expect(article.description).toBe("Theorem Team wins the 2026 TechBehemoths Awards in E-Commerce Development, Web Design and WordPress, marking three consecutive years of recognition.");
    expect(article.tags).toEqual(["Theorem Team", "TechBehemoths", "Awards 2026", "E-Commerce Development", "Web Design", "WordPress", "Nigeria", "Shopify Agency"]);
  });

  it("names exactly the three supplied 2026 categories and shows each matching badge once", () => {
    const items = Array.from(body().querySelectorAll("ul")[0]?.querySelectorAll("li") ?? []).map((li) => li.textContent);
    expect(items).toEqual(["E-Commerce Development — 2026 Winner", "Web Design — 2026 Winner", "WordPress — 2026 Winner"]);
    const images = Array.from(body().querySelectorAll("img"));
    expect(images.map((img) => img.getAttribute("alt"))).toEqual([
      "Theorem Team 2026 TechBehemoths E-Commerce Development Award Winner",
      "Theorem Team 2026 TechBehemoths Web Design Award Winner",
      "Theorem Team 2026 TechBehemoths WordPress Award Winner",
    ]);
    expect(images.map((img) => img.getAttribute("src")?.split("/").pop())).toEqual([
      "techbehemoths-2026-ecommerce-development.png", "techbehemoths-2026-web-design.png", "techbehemoths-2026-wordpress.png",
    ]);
    images.forEach((img) => { expect(img.getAttribute("width")).toBe("970"); expect(img.getAttribute("height")).toBe("763"); });
  });

  it("lists the six supplied sections in the contents and calculates reading time from the body", () => {
    expect(article.headings.map((heading) => heading.text)).toEqual([
      "Three Years of Recognition",
      "Three Categories. Three Areas of Expertise.",
      "What Makes the 2026 Recognition Meaningful?",
      "A Thank You to Our Clients, Team, and Community",
      "Building From Nigeria, Working Beyond Borders",
      "Three Consecutive Years. We're Just Getting Started.",
    ]);
    article.headings.forEach((heading) => expect(body().getElementById(heading.id)?.textContent).toBe(heading.text));
    expect(article.readingTime).toBe(blogReadingTime(article.bodyHtml));
    expect(article.readingTime).toBeGreaterThanOrEqual(3);
    expect(body().querySelectorAll("h1, script, iframe")).toHaveLength(0);
  });

  it("links only to existing pages and makes no top-ranking claim", () => {
    const links = Array.from(body().querySelectorAll("a")).map((link) => link.getAttribute("href")).sort();
    expect(links).toEqual(["/about", "/ai-ecom", "/build-with-us", "/case-studies", "/landing-pages", "/services/cro", "/services/retention", "/shopify-build"]);
    expect(article.bodyHtml).not.toMatch(/world's best|number one|no\. ?1/i);
  });

  it("shows the owner-prioritised related articles that exist", () => {
    const related = relatedBlogPosts(getBlogPost(slug)!);
    expect(related.map((post) => post.title)).toEqual([
      "Theorem Team Named a Top Shopify Company in Nigeria by Clutch in 2026",
      "Theorem Team Named Leading eCommerce Growth & CRO Agency 2026 by MEA Markets",
      "Theorem Team Recognized by Clutch With Three New 2026 Awards",
    ]);
  });
});
