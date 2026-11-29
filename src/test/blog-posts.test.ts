import { describe, it, expect } from "vitest";
import { blogPosts } from "@/components/blog-posts-data";
describe("blog listing", () => {
  it("lists all 21 existing articles on the live blog URLs", () => {
    expect(blogPosts).toHaveLength(21);
    expect(new Set(blogPosts.map(p => p.href)).size).toBe(21);
    blogPosts.forEach(p => expect(p.href).toMatch(/^https:\/\/www\.theoremteam\.net\/blogandresources\/.+/));
  });
});
