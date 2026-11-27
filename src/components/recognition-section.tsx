import { ImagePlus } from "lucide-react";

export type RecognitionAward = {
  id: string;
  name: string;
  imageUrl?: string;
  caption?: string;
};

const awardPlaceholders: RecognitionAward[] = [
  { id: "award-placeholder-1", name: "Award badge image placeholder" },
  { id: "award-placeholder-2", name: "Award badge image placeholder" },
  { id: "award-placeholder-3", name: "Award badge image placeholder" },
  { id: "award-placeholder-4", name: "Award badge image placeholder" },
];

function Award({ award }: { award: RecognitionAward }) {
  if (!award.imageUrl) {
    return (
      <div className="recognition-award recognition-award-placeholder">
        <ImagePlus aria-hidden="true" />
        <span>AWARD BADGE</span>
        <small>IMAGE PLACEHOLDER</small>
      </div>
    );
  }

  return (
    <figure className="recognition-award">
      <img src={award.imageUrl} alt={award.name} loading="lazy" decoding="async" />
      {award.caption ? <figcaption>{award.caption}</figcaption> : null}
    </figure>
  );
}

export function RecognitionSection({ awards = [] }: { awards?: RecognitionAward[] }) {
  const items = awards.length > 0 ? awards : awardPlaceholders;

  return (
    <section className="recognition-section" aria-labelledby="recognition-heading">
      <div className="recognition-grid">
        <div className="recognition-editorial">
          <p className="recognition-eyebrow"><span className="status-dot" />RECOGNIZED FOR THE WORK</p>
          <h2 id="recognition-heading">
            <span>MULTI-AWARD-WINNING</span>
            <span><span className="recognition-highlight">SHOPIFY</span> AGENCY</span>
          </h2>
          <p className="recognition-copy">Recognized for building high-performing ecommerce experiences and growth systems for ambitious brands.</p>
        </div>

        <div className="recognition-gallery">
          <div className="recognition-awards-viewport" role="region" aria-label="Award badge gallery" tabIndex={0}>
            <div className="recognition-awards-track">
              {[0, 1].map((copy) => (
                <div className="recognition-awards-sequence" key={copy} aria-hidden={copy === 1 ? true : undefined}>
                  {items.map((award) => <Award award={award} key={`${copy}-${award.id}`} />)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
