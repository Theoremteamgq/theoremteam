import bathSavvy from "@/assets/work-bath-savvy.jpg.asset.json";
import candyStore from "@/assets/work-2-kids-candy.png.asset.json";
import krazyKats from "@/assets/work-3-krazy-kats.jpg.asset.json";
import styleInEverySpace from "@/assets/work-style-in-every-space.png.asset.json";

export const selectedWork = [
  {
    id: "bath-savvy-naturals",
    name: "Bath Savvy Naturals",
    image: bathSavvy.url,
    location: "Ferndale, Michigan",
    description: "A retention system built to bring more customers back.",
    service: "RETENTION MARKETING",
    result: 25,
    resultLabel: "Increase in sales",
  },
  {
    id: "2-kids-candy-store",
    name: "2 Kids Candy Store",
    image: candyStore.url,
    location: "Newport, OR",
    description: "A landing page revamp designed to turn more visitors into buyers.",
    service: "LANDING PAGE REVAMP",
    result: 15,
    resultLabel: "Increase in sales",
  },
  {
    id: "3-krazy-kats-diamond-art",
    name: "3 Krazy Kats Diamond Art",
    image: krazyKats.url,
    location: "USA",
    description: "A DTC storefront built around a stronger ecommerce buying experience.",
    service: "DTC WEBSITE",
    result: 40,
    resultLabel: "Increase",
  },
  {
    id: "styleineveryspace",
    name: "StyleInEverySpace",
    image: styleInEverySpace.url,
    location: "UK",
    description: "A mobile commerce experience built for Android and iOS.",
    service: "APP DEVELOPMENT",
    result: 10,
    resultLabel: "Additional result",
  },
] as const;