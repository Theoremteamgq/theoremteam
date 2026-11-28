import { aiEcomBuildContent } from "@/components/ai-ecom-build-data";
import characterAsset from "@/assets/theorem-team-lime-character.png.asset.json";

export function AiEcomWhatWeBuild() {
  const { eyebrow, heading, intro, items } = aiEcomBuildContent;

  return (
    <section className="aie-build" id="what-we-build" aria-labelledby="aie-build-heading">
      <div className="aie-build-inner">
        <div className="aie-build-visual" aria-hidden="true">
          <img
            className="aie-build-character"
            src={characterAsset.url}
            alt=""
            width={1160}
            height={1355}
            loading="lazy"
            draggable={false}
          />
        </div>

        <div className="aie-build-copy">
          <p className="aie-build-eyebrow">{eyebrow}</p>
          <h2 className="aie-build-heading" id="aie-build-heading">
            <span>{heading[0]}</span>
            <span>{heading[1]}</span>
          </h2>
          <p className="aie-build-intro">{intro}</p>

          <ul className="aie-build-grid">
            {items.map((item) => (
              <li className="aie-build-item" key={item.n}>
                <span className="aie-build-num">{item.n}</span>
                <h3 className="aie-build-title">{item.title}</h3>
                <p className="aie-build-body">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
