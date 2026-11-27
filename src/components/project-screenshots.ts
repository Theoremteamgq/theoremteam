import type { ProjectScreenshot } from "./project-wall";
import project01 from "@/assets/shopify-project-01.png.asset.json";
import project02 from "@/assets/shopify-project-02.png.asset.json";
import project03 from "@/assets/shopify-project-03.png.asset.json";
import project04 from "@/assets/shopify-project-04.png.asset.json";
import project05 from "@/assets/shopify-project-05.png.asset.json";
import project06 from "@/assets/shopify-project-06.png.asset.json";
import project07 from "@/assets/shopify-project-07.png.asset.json";
import project08 from "@/assets/shopify-project-08.png.asset.json";
import project09 from "@/assets/shopify-project-09.png.asset.json";
import project10 from "@/assets/shopify-project-10.png.asset.json";

export const projectScreenshots: readonly ProjectScreenshot[] = [
  { id: "haircare", src: project01.url, alt: "Haircare Shopify experience", width: 355, height: 560 },
  { id: "skincare", src: project02.url, alt: "Skincare patch Shopify experience", width: 347, height: 593 },
  { id: "calm", src: project03.url, alt: "Wellness drinks Shopify experience", width: 347, height: 572 },
  { id: "punch", src: project04.url, alt: "Punch Pop Shopify product page", width: 352, height: 612 },
  { id: "supplements", src: project05.url, alt: "Clean supplements Shopify experience", width: 345, height: 552 },
  { id: "mushrooms", src: project06.url, alt: "Mushroom formulas Shopify experience", width: 341, height: 597 },
  { id: "sleep", src: project07.url, alt: "Sleep wellness Shopify experience", width: 346, height: 605 },
  { id: "caviar", src: project08.url, alt: "Caviar Shopify product page", width: 350, height: 595 },
  { id: "pets", src: project09.url, alt: "Fresh dog food Shopify experience", width: 342, height: 597 },
  { id: "energy", src: project10.url, alt: "Energy wellness Shopify experience", width: 347, height: 603 },
];