import { caseStudies, type CaseStudy } from "@/components/case-studies-data";

// Owner-supplied selection: only published case studies may appear in the
// navigation's FEATURED WORK panel. Keep this list to two entries.
export const featuredWorkSlugs = ["bath-savvy-naturals", "3-krazy-kats-diamond-art"] as const;

export const featuredWork: CaseStudy[] = featuredWorkSlugs
  .map((slug) => caseStudies.find((c) => c.slug === slug))
  .filter((c): c is CaseStudy => Boolean(c));
