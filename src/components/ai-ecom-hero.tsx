import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import characterVideo from "@/assets/hatch-lime.mp4.asset.json";
import characterPoster from "@/assets/hatch-lime-poster.png.asset.json";
import lovableLogo from "@/assets/lovable-certified-full-on-light.svg.asset.json";

export const aiEcomHeroLinks = {
  lovable: "https://lovable.dev/",
  primary: "/build-with-us",
} as const;
export const aiEcomExploreDestination: string | null = null;

const capabilities = ["AGENTIC COMMERCE", "CHATGPT ADS", "CUSTOM AI WORKFLOWS", "AI PAGE DESIGN"];
export function AiEcomHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => {
      const video = videoRef.current;
      if (!video) return;
      if (motion.matches) {
        video.pause();
        video.currentTime = 0;
      } else {
        void video.play().catch(() => {});
      }
    };
    updatePlayback();
    motion.addEventListener("change", updatePlayback);
    return () => motion.removeEventListener("change", updatePlayback);
  }, []);

  return (
    <section className="aie-hero" aria-labelledby="aie-heading">
      <div className="aie-hero-inner">
        <div className="aie-copy">
          <a className="aie-partner" href={aiEcomHeroLinks.lovable} target="_blank" rel="noreferrer" aria-label="Visit Lovable (opens in a new tab)">
            <img src={lovableLogo.url} alt="Lovable Certified Partner" width={522} height={176} />
          </a>

          <p className="aie-eyebrow">AI ECOMMERCE</p>
          <h1 id="aie-heading" className="aie-heading">
            <span>BUILDING THE AI SYSTEMS</span>
            <span>BEHIND MODERN ECOMMERCE.</span>
          </h1>
          <p className="aie-description">We build practical AI systems for ecommerce brands — from agentic commerce and AI-powered advertising to custom workflows and AI-built storefront experiences.</p>

          <ul className="aie-capabilities" aria-label="AI ecommerce capabilities">
            {capabilities.map((capability) => <li key={capability}>{capability}</li>)}
          </ul>

          <div className="aie-actions">
            <Button asChild variant="project" className="aie-button aie-button-primary"><Link to={aiEcomHeroLinks.primary}>BUILD WITH US <ArrowRight aria-hidden="true" /></Link></Button>
            {aiEcomExploreDestination ? (
              <Button asChild variant="ghost" className="aie-button aie-button-secondary"><a href={aiEcomExploreDestination}>EXPLORE AI ECOM <ArrowRight aria-hidden="true" /></a></Button>
            ) : (
              <Button type="button" variant="ghost" className="aie-button aie-button-secondary" disabled>EXPLORE AI ECOM <ArrowRight aria-hidden="true" /></Button>
            )}
          </div>
        </div>

        <div className="aie-visual" id="ai-ecom-visual">
          <video
            ref={videoRef}
            className="aie-character-video"
            src={characterVideo.url}
            poster={characterPoster.url}
            width={320}
            height={320}
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-label="Lime AI ecommerce character working on a laptop"
          />
        </div>
      </div>
    </section>
  );
}
