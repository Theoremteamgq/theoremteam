import { useState } from "react";
import { Play, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { videoTestimonials, type VideoTestimonial } from "./video-testimonials-data";

export function VideoTestimonialsSection() {
  const [active, setActive] = useState<VideoTestimonial | null>(null);
  if (videoTestimonials.length === 0) return null;
  return (
    <section className="video-testimonials" id="video-testimonials" aria-labelledby="video-testimonials-heading">
      <p className="section-eyebrow video-eyebrow">VIDEO TESTIMONIALS</p>
      <h2 className="video-heading" id="video-testimonials-heading">HEAR IT FROM THE BRANDS WE'VE BUILT WITH.</h2>
      <div className="video-grid">
        {videoTestimonials.map((v) => (
          <button type="button" key={v.youtubeId} className="video-card" onClick={() => setActive(v)} aria-label={`Play video testimonial from ${v.name}`}>
            <img className="video-thumb" src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="video-play" aria-hidden="true"><Play /></span>
            <span className="video-info">
              <span className="video-name">{v.name}</span>
              <span className="video-country">{v.country}</span>
              <span className="video-descriptor">{v.descriptor}</span>
            </span>
          </button>
        ))}
      </div>
      <Dialog open={active !== null} onOpenChange={(o) => { if (!o) setActive(null); }}>
        <DialogContent className="video-modal">
          <DialogTitle className="sr-only">{active ? `Video testimonial from ${active.name}` : "Video testimonial"}</DialogTitle>
          {active && (
            <iframe className="video-frame" src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}?autoplay=1&rel=0`} title={`Video testimonial from ${active.name}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          )}
          <DialogClose className="video-close" aria-label="Close video"><X /></DialogClose>
        </DialogContent>
      </Dialog>
    </section>
  );
}
