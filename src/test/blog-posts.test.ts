import { describe, it, expect } from "vitest";
import { createHash } from "node:crypto";
import { blogPosts, blogFilters, filterBlogPosts, getBlogPost, relatedBlogPosts } from "@/components/blog-posts-data";

function normalizedText(html: string) {
  const document = new DOMParser().parseFromString(html, "text/html");
  return (document.body.textContent ?? "").replace(/\s+/g, " ").trim();
}

describe("blog migration", () => {
  it("lists all 21 articles with unique internal routes", () => {
    expect(blogPosts).toHaveLength(21);
    expect(new Set(blogPosts.map((post) => post.slug)).size).toBe(21);
    blogPosts.forEach((post) => {
      expect(getBlogPost(post.slug)?.title).toBe(post.title);
      expect(post.slug).not.toContain("blogandresources");
      expect(post.featuredImage.src).toContain("/__l5e/assets-v1/");
      expect(post.featuredImage.shareSrc).toContain("/__l5e/assets-v1/");
    });
  });

  it("preserves every article's source words exactly", () => {
    blogPosts.forEach((post) => {
      const hash = createHash("sha256").update(normalizedText(post.bodyHtml)).digest("hex");
      expect(hash, post.slug).toBe(post.sourceTextHash);
    });
  });

  it("preserves source content structure and links", () => {
    blogPosts.forEach((post) => {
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
    blogPosts.forEach((post) => {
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
    expect(sum).toBe(21);
    expect(filterBlogPosts("awards")).toHaveLength(5);
    expect(filterBlogPosts("nonsense")).toHaveLength(21);
  });
});
