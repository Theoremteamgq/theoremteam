import { retentionProblemContent } from "@/components/retention-problem-data";

function AcquisitionJourney() {
  return (
    <svg className="ret-problem-svg" viewBox="0 0 360 210" aria-hidden="true" focusable="false">
      <g className="retp-cost">
        <path className="retp-line retp-muted" d="M36 51V27M36 51H96" />
        <path className="retp-lime-fill" d="M46 42h9v9h-9zM61 34h9v17h-9zM76 24h9v27h-9z" />
        <text className="retp-label" x="36" y="17">ACQUISITION COST</text>
      </g>
      <path className="retp-line retp-lime" d="M55 112H174" />
      <path className="retp-line retp-lime" d="m163 105 11 7-11 7" />
      <path className="retp-line retp-muted retp-dash" d="M186 112H289" />
      <path className="retp-line retp-muted" d="m278 105 11 7-11 7" />
      <path className="retp-line retp-muted retp-dash" d="M300 124v30" />
      <circle className="retp-node retp-lime-fill" cx="45" cy="112" r="11" />
      <circle className="retp-node retp-lime-fill" cx="180" cy="112" r="11" />
      <circle className="retp-node retp-open" cx="300" cy="112" r="11" />
      <path className="retp-line" d="M41 112h8M176 112h8M296 112h8" />
      <text className="retp-label" x="45" y="143" textAnchor="middle">ACQUISITION</text>
      <text className="retp-label" x="180" y="143" textAnchor="middle">FIRST PURCHASE</text>
      <text className="retp-label" x="300" y="174" textAnchor="middle">DROP-OFF</text>
      <path className="retp-line retp-muted" d="M36 184H324" />
      <path className="retp-lime-fill" d="M36 181h72v6H36z" />
    </svg>
  );
}

function CustomerSegmentation() {
  return (
    <svg className="ret-problem-svg" viewBox="0 0 360 210" aria-hidden="true" focusable="false">
      <rect className="retp-panel" x="20" y="20" width="320" height="170" rx="10" />
      <path className="retp-line" d="M20 50H340" />
      <circle className="retp-lime-fill" cx="35" cy="35" r="3" />
      <circle className="retp-muted-fill" cx="46" cy="35" r="3" />
      <circle className="retp-muted-fill" cx="57" cy="35" r="3" />
      <text className="retp-label" x="75" y="39">CUSTOMER LIFECYCLE</text>

      <text className="retp-label" x="38" y="76">NEW</text>
      <circle className="retp-open" cx="105" cy="72" r="7" />
      <circle className="retp-open" cx="125" cy="72" r="7" />
      <circle className="retp-open" cx="145" cy="72" r="7" />
      <path className="retp-line retp-muted" d="M38 88H174" />

      <text className="retp-label" x="38" y="113">ACTIVE</text>
      <circle className="retp-lime-fill" cx="105" cy="109" r="7" />
      <circle className="retp-lime-fill" cx="125" cy="109" r="7" />
      <circle className="retp-open" cx="145" cy="109" r="7" />
      <path className="retp-line retp-muted" d="M38 125H174" />

      <text className="retp-label" x="38" y="150">VIP</text>
      <circle className="retp-lime-fill" cx="105" cy="146" r="7" />
      <circle className="retp-lime-fill" cx="125" cy="146" r="7" />
      <circle className="retp-lime-fill" cx="145" cy="146" r="7" />

      <rect className="retp-opportunity" x="205" y="67" width="115" height="96" rx="8" />
      <text className="retp-label" x="220" y="90">INACTIVE</text>
      <circle className="retp-open retp-dash" cx="226" cy="112" r="7" />
      <circle className="retp-open retp-dash" cx="246" cy="112" r="7" />
      <circle className="retp-open retp-dash" cx="266" cy="112" r="7" />
      <rect className="retp-lime-fill" x="220" y="133" width="86" height="17" rx="8.5" />
      <text className="retp-label retp-small" x="263" y="145" textAnchor="middle">OPPORTUNITY</text>
    </svg>
  );
}

function RepeatPurchaseJourney() {
  return (
    <svg className="ret-problem-svg" viewBox="0 0 360 210" aria-hidden="true" focusable="false">
      <text className="retp-label retp-text-muted" x="22" y="49">CURRENT</text>
      <path className="retp-line retp-muted retp-dash" d="M68 78H289" />
      <path className="retp-line retp-muted" d="m278 71 11 7-11 7" />
      <circle className="retp-lime-fill" cx="58" cy="78" r="9" />
      <circle className="retp-open" cx="180" cy="78" r="9" />
      <circle className="retp-open" cx="300" cy="78" r="9" />
      <path className="retp-line retp-muted" d="m296 74 8 8m0-8-8 8" />
      <text className="retp-label retp-small" x="58" y="102" textAnchor="middle">FIRST PURCHASE</text>
      <text className="retp-label retp-small" x="180" y="102" textAnchor="middle">SILENCE</text>
      <text className="retp-label retp-small" x="300" y="102" textAnchor="middle">CUSTOMER LOST</text>

      <path className="retp-line retp-muted" d="M22 121H338" />
      <text className="retp-label retp-text-muted" x="22" y="143">ALTERNATIVE</text>
      <path className="retp-line retp-lime" d="M68 169H289" />
      <path className="retp-line retp-lime" d="m278 162 11 7-11 7" />
      <circle className="retp-lime-fill" cx="58" cy="169" r="9" />
      <circle className="retp-lime-fill" cx="180" cy="169" r="9" />
      <circle className="retp-lime-fill" cx="300" cy="169" r="9" />
      <path className="retp-line" d="m176 169 3 3 6-7M296 169h8" />
      <text className="retp-label retp-small" x="58" y="193" textAnchor="middle">FIRST PURCHASE</text>
      <text className="retp-label retp-small" x="180" y="193" textAnchor="middle">ENGAGEMENT</text>
      <text className="retp-label retp-small" x="300" y="193" textAnchor="middle">REPEAT PURCHASE</text>
    </svg>
  );
}

const visuals = {
  acquisition: AcquisitionJourney,
  segmentation: CustomerSegmentation,
  repeat: RepeatPurchaseJourney,
} as const;

export function RetentionProblemSection() {
  const { eyebrow, heading, intro, cards, statement } = retentionProblemContent;

  return (
    <section className="ret-problem" aria-labelledby="ret-problem-heading">
      <div className="ret-problem-inner">
        <header className="ret-problem-head">
          <p className="ret-problem-eyebrow">{eyebrow}</p>
          <h2 id="ret-problem-heading">
            <span>{heading[0]}</span>
            <span>{heading[1]}</span>
          </h2>
          <p className="ret-problem-intro">{intro}</p>
        </header>

        <ol className="ret-problem-grid">
          {cards.map((card) => {
            const Visual = visuals[card.visual];
            return (
              <li className="ret-problem-card" key={card.number}>
                <div className="ret-problem-visual"><Visual /></div>
                <div className="ret-problem-card-copy">
                  <span className="ret-problem-number">{card.number}</span>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <p className="ret-problem-statement">
          <span>{statement[0]}</span>
          <span>{statement[1]}</span>
        </p>
      </div>
    </section>
  );
}
