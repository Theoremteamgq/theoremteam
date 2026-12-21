import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { blogArticles } from "@/components/blog-articles-data";
import { authoredBlogArticles } from "@/components/blog-authored-articles";
import { caseStudies } from "@/components/case-studies-data";
import { SITE_URL } from "@/lib/seo";
import { buildSitemapXml, staticPaths } from "../routes/sitemap[.]xml";

const ORIGIN = "https://www.theoremteam.net";

describe("sitemap publication", () => {
  it("serves the sitemap from the live domain only", () => {
    const xml = buildSitemapXml();
    const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1] ?? "");
    expect(locations.length).toBeGreaterThan(0);
    expect(locations.every((href) => href.startsWith(`${ORIGIN}/`))).toBe(true);
    expect(xml).not.toContain("lovable.app");
    expect(SITE_URL).toBe(ORIGIN);
  });

  it("lists every public page, article and case study", () => {
    const xml = buildSitemapXml();
    const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1] ?? "");
    expect(locations.length).toBe(staticPaths.length + blogArticles.length + authoredBlogArticles.length + caseStudies.length);
    expect(locations).toContain(`${ORIGIN}/services/cro`);
    expect(locations).toContain(`${ORIGIN}/blog/${blogArticles[0]?.slug}`);
    expect(locations).toContain(`${ORIGIN}/blog/theorem-team-techbehemoths-awards-third-consecutive-year-2026`);
    expect(locations).toContain(`${ORIGIN}/case-studies/${caseStudies[0]?.slug}`);
  });

  it("declares the same sitemap address in robots.txt", async () => {
    const robots = await readFile(join(process.cwd(), "public", "robots.txt"), "utf8");
    expect(robots).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`);
    expect(robots).not.toContain("lovable.app");
  });
});
