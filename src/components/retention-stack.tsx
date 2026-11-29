import { retentionStackContent } from "@/components/retention-stack-data";
import { imageDimensions } from "@/lib/image-dimensions";

export function RetentionStack() {
  const { eyebrow, heading, intro, platforms } = retentionStackContent;
  const primaryPlatforms = platforms.slice(0, 2);
  const additionalPlatforms = platforms.slice(2);

  return (
    <section className="sbk ret-stack" aria-labelledby="ret-stack-heading">
      <div className="sbk-inner">
        <header className="sbk-head">
          <p className="sbk-eyebrow">{eyebrow}</p>
          <h2 id="ret-stack-heading">
            <span>{heading[0]}</span>
            <span>{heading[1]}</span>
          </h2>
          <p>{intro}</p>
        </header>

        <ul className="sbk-grid">
          {primaryPlatforms.map((platform) => (
            <li className="sbk-card" key={platform.name}>
              <div className="sbk-top">
                <span className="sbk-logo">
                  <img
                    className="sbk-logo-wide"
                    src={platform.asset.url}
                    alt={`${platform.name} logo`}
                    {...imageDimensions(platform.asset.url)}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <div>
                  <h3>{platform.name}</h3>
                  <p className="sbk-cat">{platform.badge}</p>
                </div>
              </div>
              <p className="sbk-body">{platform.description}</p>
            </li>
          ))}
          <li className="sbk-card ret-stack-more">
            <h3 className="sr-only">Additional retention platforms</h3>
            <ul className="ret-stack-more-grid" aria-label="Additional retention platforms">
              {additionalPlatforms.map((platform) => (
                <li className="ret-stack-more-logo" key={platform.name}>
                  <img
                    src={platform.asset.url}
                    alt={`${platform.name} logo`}
                    {...imageDimensions(platform.asset.url)}
                    loading="lazy"
                    decoding="async"
                  />
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </div>
    </section>
  );
}
