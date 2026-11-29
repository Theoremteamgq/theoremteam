import shopify from "@/assets/platform-shopify.webp.asset.json";
import replo from "@/assets/platform-replo.svg.asset.json";
import klaviyo from "@/assets/platform-klaviyo.svg.asset.json";
import loox from "@/assets/platform-loox.svg.asset.json";
import gridPixel from "@/assets/platform-gridpixel.webp.asset.json";
import gemPages from "@/assets/platform-gempages.svg.asset.json";
import claude from "@/assets/platform-claude.svg.asset.json";
import figma from "@/assets/platform-figma.svg.asset.json";
import chatGPT from "@/assets/platform-chatgpt.svg.asset.json";
import lovable from "@/assets/platform-lovable.svg.asset.json";
import { imageDimensions } from "@/lib/image-dimensions";

const rows = [
  [
    { name: "Shopify", src: shopify.url, mark: "shopify" },
    { name: "Replo", src: replo.url, mark: "replo" },
    { name: "Klaviyo", src: klaviyo.url, mark: "klaviyo" },
    { name: "Loox", src: loox.url, mark: "loox" },
    { name: "Grid & Pixel", src: gridPixel.url, mark: "gridpixel" },
  ],
  [
    { name: "GemPages", src: gemPages.url, mark: "gempages" },
    { name: "Claude", src: claude.url, mark: "symbol" },
    { name: "Figma", src: figma.url, mark: "symbol" },
    { name: "ChatGPT", src: chatGPT.url, mark: "symbol" },
    { name: "Lovable", src: lovable.url, mark: "lovable" },
  ],
];

export function PlatformMarquee() {
  return (
    <section className="platform-section" aria-labelledby="platform-heading">
      <div className="platform-section-inner">
        <h2 id="platform-heading">BUILT WITH THE BEST IN COMMERCE &amp; DESIGN</h2>
        <div className="platform-rows">
          {rows.map((logos, row) => (
            <div className={`platform-row platform-row-${row === 0 ? "right" : "left"}`} key={row}>
              <div className="platform-track">
                {[0, 1].map((copy) => (
                  <div className="platform-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
                    {[0, 1].map((repeat) => (
                      <div className={`platform-sequence${repeat === 1 ? " platform-repeat" : ""}`} key={repeat} aria-hidden={repeat === 1 ? true : undefined}>
                        {logos.map((logo) => (
                          <img className={`platform-logo platform-logo-${logo.mark}`} src={logo.src} alt={copy === 0 && repeat === 0 ? logo.name : ""} {...imageDimensions(logo.src)} title={logo.name} key={logo.name} decoding="async" />
                        ))}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}