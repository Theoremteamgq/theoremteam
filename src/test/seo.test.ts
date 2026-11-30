import { describe, expect, it } from "vitest";
import { blogPosts } from "@/components/blog-posts-data";
import { blogModifiedDates } from "@/components/blog-seo-data";
import { blogFeaturedImages1200 } from "@/components/blog-responsive-images";
import { caseStudies } from "@/components/case-studies-data";
import { createSeoHead, createServiceSchema, globalStructuredDataScript, ORGANIZATION_ID } from "@/lib/seo";
import { getCaseStudyShareImage, getPageShareImage, siteShareImage } from "@/lib/seo-share-images";

describe("SEO metadata architecture", () => {
  it("creates a self-referencing canonical, complete social metadata, WebPage and breadcrumbs", () => {
    const head = createSeoHead({
      title: "Conversion Rate Optimization — Theorem Team",
      description: "Turn more existing Shopify traffic into customers and revenue.",
      path: "/services/cro",
      image: { url: "/__l5e/assets-v1/example/cro.png", width: 1200, height: 630, alt: "CRO analytics" },
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Services", path: "/#services" }, { name: "CRO", path: "/services/cro" }],
    });
    expect(head.links).toEqual([{ rel: "canonical", href: "https://www.theoremteam.net/services/cro" }]);
    expect(head.meta).toContainEqual({ property: "og:url", content: "https://www.theoremteam.net/services/cro" });
    expect(head.meta).toContainEqual({ name: "twitter:title", content: "Conversion Rate Optimization — Theorem Team" });
    expect(head.meta).toContainEqual({ name: "twitter:description", content: "Turn more existing Shopify traffic into customers and revenue." });
    expect(head.meta).toContainEqual({ property: "og:image:width", content: "1200" });
    expect(head.meta).toContainEqual({ property: "og:image:height", content: "630" });
    const script = head.scripts[0];
    expect(script).toBeDefined();
    const graph = JSON.parse(script!.children)["@graph"] as { "@type": string }[];
    expect(graph.some((item) => item["@type"] === "WebPage")).toBe(true);
    expect(graph.some((item) => item["@type"] === "BreadcrumbList")).toBe(true);
  });

  it("connects services to Theorem Team without inventing a street address", () => {
    const schema = createServiceSchema({ name: "Retention Marketing", description: "Retention systems for repeat purchases.", path: "/services/retention" });
    expect(schema["provider"]).toEqual({ "@id": ORGANIZATION_ID });
    expect(schema["url"]).toBe("https://www.theoremteam.net/services/retention");
    expect(schema["address"]).toBeUndefined();
  });

  it("uses only the supplied organization, founder and official profile entities", () => {
    const graph = JSON.parse(globalStructuredDataScript.children)["@graph"] as Record<string, unknown>[];
    const organization = graph.find((item) => item["@type"] === "Organization");
    const website = graph.find((item) => item["@type"] === "WebSite");
    const founder = graph.find((item) => item["@type"] === "Person");
    expect(organization?.["legalName"]).toBe("THEOREM TEAM LTD");
    expect(organization?.["foundingDate"]).toBe("2022");
    expect(organization?.["address"]).toBeUndefined();
    expect(website?.["publisher"]).toEqual({ "@id": ORGANIZATION_ID });
    expect(founder?.["name"]).toBe("Remilekun Adeagbo");
    expect(globalStructuredDataScript.children).toContain("https://www.linkedin.com/company/theoremteam/");
    expect(globalStructuredDataScript.children).not.toContain("facebook.com");
  });
});

describe("Blog and case-study SEO coverage", () => {
  it("gives all 21 articles unique metadata, a real modified date and responsive artwork", () => {
    expect(blogPosts).toHaveLength(21);
    expect(new Set(blogPosts.map((post) => post.seoTitle)).size).toBe(21);
    expect(new Set(blogPosts.map((post) => post.description)).size).toBe(21);
    for (const post of blogPosts) {
      expect(blogModifiedDates[post.slug], post.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(blogFeaturedImages1200[post.slug], post.slug).toContain("/__l5e/assets-v1/");
      expect(post.featuredImage.shareSrc).toContain("/__l5e/assets-v1/");
      expect(post.featuredImage.alt.length).toBeGreaterThan(20);
    }
  });

  it("gives every case study a share-sized image and accurate intrinsic image information", () => {
    for (const study of caseStudies) {
      const share = getCaseStudyShareImage(study.slug);
      expect(share, study.slug).toBeDefined();
      expect(share).toMatchObject({ width: 1200, height: 630 });
      expect(study.imageAlt.length).toBeGreaterThan(10);
      expect(study.imageWidth).toBeGreaterThan(0);
      expect(study.imageHeight).toBeGreaterThan(0);
    }
  });

  it("uses page-specific share renditions for the main visual landing pages", () => {
    for (const path of ["/", "/about", "/blog", "/shopify-build", "/landing-pages", "/ai-ecom", "/services/retention", "/services/cro", "/pre-built-store", "/case-studies", "/awards", "/partners", "/find-review-us"]) {
      expect(getPageShareImage(path), path).toMatchObject({ width: 1200, height: 630 });
    }
  });

  it("uses the supplied brand card as the sitewide social preview image", () => {
    expect(siteShareImage.url).toContain("/__l5e/assets-v1/");
    expect(siteShareImage.url).toContain("share-social-preview.png");
    expect(siteShareImage).toMatchObject({ width: 1200, height: 630 });
    expect(siteShareImage.alt).toContain("We don't just build stores. We build better commerce.");

    const head = createSeoHead({
      title: "Contact — Theorem Team",
      description: "Talk to Theorem Team about a Shopify build.",
      path: "/contact",
    });
    const absolute = `https://www.theoremteam.net${siteShareImage.url}`;
    expect(head.meta).toContainEqual({ property: "og:image", content: absolute });
    expect(head.meta).toContainEqual({ name: "twitter:image", content: absolute });
    expect(head.meta).toContainEqual({ property: "og:image:alt", content: siteShareImage.alt });
    expect(head.meta).toContainEqual({ name: "twitter:card", content: "summary_large_image" });
    expect(getPageShareImage("/")).toEqual(siteShareImage);
  });
});
