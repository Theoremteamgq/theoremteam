import { retentionStackContent } from "@/components/retention-stack-data";

export function RetentionStack() {
  const { eyebrow, heading, intro, platforms } = retentionStackContent;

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
          {platforms.map((platform) => (
            <li className="sbk-card" key={platform.name}>
              <div className="sbk-top">
                <span className="sbk-logo">
                  <img
                    className="sbk-logo-wide"
                    src={platform.asset.url}
                    alt={`${platform.name} logo`}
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
        </ul>
      </div>
    </section>
  );
}
