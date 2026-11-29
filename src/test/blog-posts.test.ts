import { describe, it, expect } from "vitest";
import { blogPosts } from "@/components/blog-posts-data";
describe("blog listing", () => {
  it("lists all 21 existing articles on the live blog URLs", () => {
    expect(blogPosts).toHaveLength(21);
    expect(new Set(blogPosts.map(p => p.href)).size).toBe(21);
    blogPosts.forEach(p => expect(p.href).toMatch(/^https:\/\/www\.theoremteam\.net\/blogandresources\/.+/));
  });
});
import { blogFilters, filterBlogPosts } from "@/components/blog-posts-data";
describe("blog filters", () => {
  it("every article belongs to exactly one topic", () => {
    const sum = blogFilters.filter(f => f.id !== "all").reduce((n, f) => n + filterBlogPosts(f.id).length, 0);
    expect(sum).toBe(21);
    expect(filterBlogPosts("awards")).toHaveLength(5);
    expect(filterBlogPosts("nonsense")).toHaveLength(21);
  });
});
