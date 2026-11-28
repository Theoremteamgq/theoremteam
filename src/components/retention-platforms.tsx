import { retentionPlatforms } from "@/components/retention-platforms-data";

export function RetentionPlatforms() {
  return (
    <div className="aie-tools ret-platforms" role="group" aria-label="Retention platforms we work with">
      <div className="aie-tools-track">
        {[0, 1].map((sequence) => (
          <ul className="aie-tools-sequence" key={sequence} aria-hidden={sequence === 1 ? true : undefined}>
            {retentionPlatforms.map(({ name, asset }) => (
              <li key={name}>
                <img src={asset.url} alt={sequence === 0 ? name : ""} width={120} height={26} decoding="async" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
