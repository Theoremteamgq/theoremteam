import logo0 from "@/assets/client-your-fashion-diva-mono.png.asset.json";
import logo1 from "@/assets/client-prime-pulse-x-mono.png.asset.json";
import logo2 from "@/assets/client-2-kids-candy-store-mono.png.asset.json";
import logo3 from "@/assets/client-wholesome-waxes-mono.png.asset.json";
import logo4 from "@/assets/client-san-jiff-mono.png.asset.json";
import logo5 from "@/assets/client-bath-savvy-naturals-mono.png.asset.json";
import logo6 from "@/assets/client-3-krazy-kats-mono.png.asset.json";
import logo7 from "@/assets/client-style-in-every-space-mono.png.asset.json";
import logo8 from "@/assets/client-urban-essentials-club-mono.png.asset.json";

export type ClientLogo = { name: string; src: string };

/** Owner-supplied logos of genuine Theorem Team clients only, as black monochrome artwork. */
export const clientLogos: ClientLogo[] = [
  { name: "Your Fashion Diva", src: logo0.url },
  { name: "Prime Pulse X", src: logo1.url },
  { name: "2 Kids Candy Store", src: logo2.url },
  { name: "Wholesome Waxes", src: logo3.url },
  { name: "San JIFF", src: logo4.url },
  { name: "Bath Savvy Naturals", src: logo5.url },
  { name: "3 Krazy Kats", src: logo6.url },
  { name: "Style In Every Space", src: logo7.url },
  { name: "Urban Essentials Club", src: logo8.url },
];
