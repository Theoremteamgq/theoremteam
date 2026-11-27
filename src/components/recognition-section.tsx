import markAsset from "@/assets/award-laurel-mark-white.png.asset.json";
import { awardBadges, type RecognitionAward } from "./award-badges";

function Award({ award }: { award: RecognitionAward }) {
  return (
    <figure className="recognition-award">
      <img
        src={award.imageUrl}
        alt={award.name}
        width={award.width}
        height={award.height}
        loading="eager"
        decoding="async"
      />
    </figure>
  );
}

export function RecognitionSection({
  awards = awardBadges,
}: {
  awards?: readonly RecognitionAward[];
}) {
  return (
    <section className="recognition-section" aria-labelledby="recognition-heading">
      <div className="recognition-grid">
        <div className="recognition-editorial">
          <div className="recognition-marks" aria-hidden="true">
            <img className="recognition-mark recognition-mark--tl" src={markAsset.url} alt="" width={800} height={800} loading="eager" decoding="async" />
            <img className="recognition-mark recognition-mark--tr" src={markAsset.url} alt="" width={800} height={800} loading="eager" decoding="async" />
            <img className="recognition-mark recognition-mark--br" src={markAsset.url} alt="" width={800} height={800} loading="eager" decoding="async" />
            <img className="recognition-mark recognition-mark--bl" src={markAsset.url} alt="" width={800} height={800} loading="eager" decoding="async" />
          </div>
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
                  {awards.map((award) => <Award award={award} key={`${copy}-${award.id}`} />)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
