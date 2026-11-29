import { useState } from "react";
import { Play, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { clientLogos } from "./client-logos-data";
import { videoTestimonials, type VideoTestimonial } from "./video-testimonials-data";
import { imageDimensions } from "@/lib/image-dimensions";

export function VideoTestimonialsSection() {
  const [active, setActive] = useState<VideoTestimonial | null>(null);
  if (videoTestimonials.length === 0) return null;
  const label = (v: VideoTestimonial) => (v.name ? `Play video testimonial from ${v.name}` : "Play video testimonial");
  return (
    <section className={`video-testimonials${clientLogos.length ? " has-brand-wall" : ""}`} id="video-testimonials" aria-label="Video testimonials">
      <div className="video-grid">
        {videoTestimonials.map((v) => (
          <button
            type="button"
            key={v.youtubeId}
            className={`video-card${v.name ? "" : " video-card-bare"}`}
            onClick={() => setActive(v)}
            aria-label={label(v)}
          >
            <img className="video-thumb" src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} alt="" {...imageDimensions(`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`)} loading="lazy" decoding="async" />
            <span className="video-play" aria-hidden="true"><Play /></span>
            {v.name && (
              <span className="video-info">
                <span className="video-name">{v.name}</span>
                {v.country && <span className="video-country">{v.country}</span>}
                {v.descriptor && <span className="video-descriptor">{v.descriptor}</span>}
              </span>
            )}
          </button>
        ))}
      </div>
      {clientLogos.length > 0 && (
        <div className="brand-wall">
          <h2 className="brand-wall-heading">TRUSTED BY AMBITIOUS<br />ECOMMERCE BRANDS</h2>
          <ul className="brand-grid">
            {clientLogos.map((l) => (
              <li key={l.name}><img src={l.src} alt={l.name} {...imageDimensions(l.src)} loading="lazy" decoding="async" /></li>
            ))}
          </ul>
        </div>
      )}
      <Dialog open={active !== null} onOpenChange={(o) => { if (!o) setActive(null); }}>
        <DialogContent className="video-modal">
          <DialogTitle className="sr-only">{active ? (active.name ? `Video testimonial from ${active.name}` : "Video testimonial") : "Video testimonial"}</DialogTitle>
          {active && (
            <iframe className="video-frame" src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}?autoplay=1&rel=0`} title={active.name ? `Video testimonial from ${active.name}` : "Video testimonial"} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          )}
          <DialogClose className="video-close" aria-label="Close video"><X /></DialogClose>
        </DialogContent>
      </Dialog>
    </section>
  );
}
