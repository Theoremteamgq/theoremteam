import returningMarch from "@/assets/cro-result-121729.png.asset.json";
import conversionOverTime from "@/assets/cro-result-122027.png.asset.json";
import conversionGroups from "@/assets/cro-result-122127.png.asset.json";
import averageMetrics from "@/assets/cro-result-122142.png.asset.json";
import returningNovember from "@/assets/cro-result-122230.png.asset.json";
import conversionFunnel from "@/assets/cro-result-122300.png.asset.json";
import returningOverTime from "@/assets/cro-result-122330.png.asset.json";

// Original owner-supplied results only. The final upload is the layout reference,
// not a result screenshot, and is intentionally excluded.
export const croResults = [
  { id: "returning-march", src: returningMarch.url, alt: "Returning customer rate and March customer chart", width: 415, height: 422 },
  { id: "conversion-over-time", src: conversionOverTime.url, alt: "Conversion rate over time in December", width: 487, height: 248 },
  { id: "conversion-groups", src: conversionGroups.url, alt: "Conversion rates comparing control group and sales page", width: 360, height: 417 },
  { id: "average-metrics", src: averageMetrics.url, alt: "Average order value and profit per visitor by test group", width: 352, height: 420 },
  { id: "returning-november", src: returningNovember.url, alt: "Returning customer rate and November customer chart", width: 297, height: 242 },
  { id: "conversion-funnel", src: conversionFunnel.url, alt: "Online store conversion rate and conversion funnel", width: 292, height: 206 },
  { id: "returning-over-time", src: returningOverTime.url, alt: "Returning customer rate from January to March", width: 290, height: 303 },
] as const;