import { useEffect, useRef } from "react";
import { croResults } from "./cro-results-data";

export function wrapResultsPosition(position: number, sequenceWidth: number) {
  if (sequenceWidth <= 0) return position;
  return sequenceWidth + ((position % sequenceWidth) + sequenceWidth) % sequenceWidth;
}

export function CroResultsShowcase() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; scroll: number } | null>(null);
  const pauseUntil = useRef(0);

  useEffect(() => {
    const viewport = viewportRef.current;
    const sequence = sequenceRef.current;
    if (!viewport || !sequence) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let sequenceWidth = sequence.getBoundingClientRect().width;
    viewport.scrollLeft = sequenceWidth;
    let previous = 0;
    let frame = 0;
    let focused = false;
    let movement = 0;
    const normalize = () => {
      if (sequenceWidth > 0 && (viewport.scrollLeft < sequenceWidth || viewport.scrollLeft >= sequenceWidth * 2)) {
        viewport.scrollLeft = wrapResultsPosition(viewport.scrollLeft, sequenceWidth);
      }
    };
    const advance = (time: number) => {
      if (previous && !reducedMotion.matches && !document.hidden && !drag.current && !focused && time > pauseUntil.current) {
        movement += Math.min(time - previous, 64) * 0.024;
        const pixels = Math.floor(movement);
        movement -= pixels;
        viewport.scrollLeft += pixels;
        normalize();
      }
      previous = time;
      frame = requestAnimationFrame(advance);
    };
    const pause = () => { pauseUntil.current = performance.now() + 2200; };
    const focus = () => { focused = true; };
    const blur = () => { focused = false; };
    const resize = new ResizeObserver(() => {
      const nextWidth = sequence.getBoundingClientRect().width;
      const progress = sequenceWidth > 0 ? viewport.scrollLeft % sequenceWidth : 0;
      sequenceWidth = nextWidth;
      viewport.scrollLeft = nextWidth + progress;
      normalize();
    });
    resize.observe(sequence);
    viewport.addEventListener("scroll", normalize, { passive: true });
    viewport.addEventListener("wheel", pause, { passive: true });
    viewport.addEventListener("touchstart", pause, { passive: true });
    viewport.addEventListener("touchmove", pause, { passive: true });
    viewport.addEventListener("touchend", pause, { passive: true });
    viewport.addEventListener("keydown", pause);
    viewport.addEventListener("focus", focus);
    viewport.addEventListener("blur", blur);
    frame = requestAnimationFrame(advance);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      viewport.removeEventListener("scroll", normalize);
      viewport.removeEventListener("wheel", pause);
      viewport.removeEventListener("touchstart", pause);
      viewport.removeEventListener("touchmove", pause);
      viewport.removeEventListener("touchend", pause);
      viewport.removeEventListener("keydown", pause);
      viewport.removeEventListener("focus", focus);
      viewport.removeEventListener("blur", blur);
    };
  }, []);

  return (
    <section className="cro-results" aria-label="CRO experimentation and results">
      <div
        ref={viewportRef}
        className="cro-results-viewport"
        role="region"
        aria-label="CRO result screenshots"
        tabIndex={0}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          drag.current = { x: event.clientX, scroll: event.currentTarget.scrollLeft };
          event.currentTarget.setPointerCapture(event.pointerId);
          event.currentTarget.dataset["dragging"] = "true";
          event.preventDefault();
        }}
        onPointerMove={(event) => {
          const current = drag.current;
          if (!current) return;
          const before = event.currentTarget.scrollLeft;
          event.currentTarget.scrollLeft = current.scroll + current.x - event.clientX;
          const width = sequenceRef.current?.getBoundingClientRect().width ?? 0;
          const wrapped = wrapResultsPosition(event.currentTarget.scrollLeft, width);
          const shift = wrapped - event.currentTarget.scrollLeft;
          event.currentTarget.scrollLeft = wrapped;
          current.scroll += shift;
          if (before !== wrapped) pauseUntil.current = performance.now() + 2200;
        }}
        onPointerUp={(event) => {
          drag.current = null;
          delete event.currentTarget.dataset["dragging"];
          pauseUntil.current = performance.now() + 2200;
        }}
        onPointerCancel={(event) => {
          drag.current = null;
          delete event.currentTarget.dataset["dragging"];
        }}
      >
        <div className="cro-results-track">
          {[0, 1, 2].map((copy) => (
            <ul className="cro-results-sequence" key={copy} ref={copy === 1 ? sequenceRef : undefined} aria-hidden={copy !== 1 || undefined}>
              {croResults.map((result) => (
                <li className="cro-result-card" key={result.id}>
                  <img src={result.src} alt={copy === 1 ? result.alt : ""} width={result.width} height={result.height} loading="eager" decoding="async" draggable={false} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}