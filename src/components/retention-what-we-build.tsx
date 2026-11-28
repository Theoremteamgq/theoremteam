import { retentionWhatWeBuildContent } from "@/components/retention-what-we-build-data";

function JourneyVisual() {
  return (
    <svg className="ret-build-svg" viewBox="0 0 400 170" aria-hidden="true" focusable="false">
      <text className="retb-label" x="22" y="25">CUSTOMER JOURNEY</text>
      <circle className="retb-lime-fill" cx="323" cy="21" r="4" />
      <text className="retb-label retb-muted-text" x="334" y="25">ACTIVE</text>
      <path className="retb-line retb-lime" d="M48 78H352" />
      <path className="retb-line retb-lime" d="m101 71 11 7-11 7m102-14 11 7-11 7m102-14 11 7-11 7" />
      <circle className="retb-lime-fill" cx="48" cy="78" r="10" />
      <circle className="retb-lime-fill" cx="150" cy="78" r="10" />
      <circle className="retb-lime-fill" cx="252" cy="78" r="10" />
      <circle className="retb-lime-fill" cx="352" cy="78" r="10" />
      <path className="retb-line" d="M44 78h8m94 0h8m94 0h8m94 0h8" />
      <text className="retb-label retb-small" x="48" y="111" textAnchor="middle"><tspan x="48">FIRST</tspan><tspan x="48" dy="13">PURCHASE</tspan></text>
      <text className="retb-label retb-small" x="150" y="111" textAnchor="middle"><tspan x="150">POST-</tspan><tspan x="150" dy="13">PURCHASE</tspan></text>
      <text className="retb-label retb-small" x="252" y="111" textAnchor="middle"><tspan x="252">ENGAGEMENT</tspan></text>
      <text className="retb-label retb-small" x="352" y="111" textAnchor="middle"><tspan x="352">REPEAT</tspan><tspan x="352" dy="13">PURCHASE</tspan></text>
      <path className="retb-line retb-muted" d="M22 150H378" />
    </svg>
  );
}

function AutomationVisual() {
  return (
    <svg className="ret-build-svg" viewBox="0 0 400 170" aria-hidden="true" focusable="false">
      <text className="retb-label" x="22" y="25">BEHAVIOR-BASED AUTOMATION</text>
      <rect className="retb-open" x="337" y="12" width="35" height="23" rx="3" />
      <path className="retb-line" d="m339 15 15 12 16-12" />
      <path className="retb-line retb-lime" d="M88 81H112m76 0h24m76 0h24" />
      <path className="retb-line retb-lime" d="m103 74 9 7-9 7m96-14 9 7-9 7m96-14 9 7-9 7" />
      <rect className="retb-panel" x="18" y="55" width="70" height="52" rx="7" />
      <rect className="retb-panel" x="112" y="55" width="76" height="52" rx="7" />
      <rect className="retb-lime-fill" x="212" y="55" width="76" height="52" rx="7" />
      <rect className="retb-panel" x="312" y="55" width="70" height="52" rx="7" />
      <text className="retb-label retb-small" x="53" y="85" textAnchor="middle">TRIGGER</text>
      <text className="retb-label retb-small" x="150" y="85" textAnchor="middle">SEGMENT</text>
      <text className="retb-label retb-small" x="250" y="85" textAnchor="middle">MESSAGE</text>
      <text className="retb-label retb-small" x="347" y="85" textAnchor="middle">PURCHASE</text>
      <path className="retb-line retb-muted" d="M18 139H382" />
      <circle className="retb-lime-fill" cx="18" cy="139" r="3" />
      <circle className="retb-muted-fill" cx="382" cy="139" r="3" />
    </svg>
  );
}

function WinbackVisual() {
  return (
    <svg className="ret-build-svg" viewBox="0 0 400 170" aria-hidden="true" focusable="false">
      <text className="retb-label" x="22" y="25">CUSTOMER TIMELINE</text>
      <path className="retb-line retb-muted" d="M34 77H365" />
      <path className="retb-line retb-muted" d="m82 70 10 7-10 7m74-14 10 7-10 7m68-14 10 7-10 7" />
      <path className="retb-line retb-lime" d="M324 77H365m-12-7 12 7-12 7" />
      <circle className="retb-open" cx="34" cy="77" r="9" />
      <circle className="retb-open" cx="123" cy="77" r="9" />
      <circle className="retb-open retb-dash" cx="205" cy="77" r="9" />
      <rect className="retb-lime-fill" x="250" y="58" width="82" height="38" rx="19" />
      <circle className="retb-open" cx="370" cy="77" r="9" />
      <text className="retb-label retb-small" x="291" y="81" textAnchor="middle">WIN-BACK</text>
      <text className="retb-label retb-small" x="34" y="112" textAnchor="middle">PURCHASE</text>
      <text className="retb-label retb-small" x="123" y="112" textAnchor="middle">30 DAYS</text>
      <text className="retb-label retb-small" x="205" y="112" textAnchor="middle">INACTIVE</text>
      <text className="retb-label retb-small" x="370" y="112" textAnchor="middle">RETURN</text>
      <path className="retb-line retb-muted" d="M34 137H370" />
      <path className="retb-line" d="M34 132v10m89-10v10m82-10v10m165-10v10" />
    </svg>
  );
}

function ProductsVisual() {
  return (
    <svg className="ret-build-svg" viewBox="0 0 400 170" aria-hidden="true" focusable="false">
      <rect className="retb-panel" x="20" y="29" width="98" height="105" rx="8" />
      <rect className="retb-product" x="45" y="48" width="48" height="45" rx="5" />
      <path className="retb-line" d="M57 48v-8h24v8M54 103h30" />
      <text className="retb-label retb-small" x="69" y="122" textAnchor="middle">PRODUCT A</text>
      <path className="retb-line retb-lime" d="M120 81h28m-9-7 9 7-9 7" />

      <rect className="retb-recommended" x="151" y="29" width="112" height="105" rx="8" />
      <rect className="retb-lime-fill" x="164" y="18" width="86" height="19" rx="9.5" />
      <text className="retb-label retb-tiny" x="207" y="31" textAnchor="middle">RECOMMENDED</text>
      <rect className="retb-product" x="181" y="49" width="52" height="44" rx="5" />
      <path className="retb-line" d="M193 49v-7h28v7M188 103h38" />
      <text className="retb-label retb-small" x="207" y="122" textAnchor="middle">RELATED PRODUCT</text>
      <path className="retb-line retb-lime" d="M265 81h26m-9-7 9 7-9 7" />

      <rect className="retb-panel" x="294" y="42" width="86" height="79" rx="8" />
      <circle className="retb-lime-fill" cx="337" cy="71" r="14" />
      <path className="retb-line" d="m330 71 5 5 10-12" />
      <text className="retb-label retb-small" x="337" y="102" textAnchor="middle"><tspan x="337">NEXT</tspan><tspan x="337" dy="12">PURCHASE</tspan></text>
    </svg>
  );
}

function SegmentsVisual() {
  return (
    <svg className="ret-build-svg" viewBox="0 0 400 170" aria-hidden="true" focusable="false">
      <rect className="retb-panel" x="54" y="9" width="292" height="152" rx="9" />
      <rect className="retb-lime-fill" x="60" y="68" width="280" height="29" rx="5" />
      <path className="retb-line retb-muted" d="M60 39H340M60 68H340M60 97H340M60 126H340" />
      <text className="retb-label" x="76" y="30">NEW CUSTOMER</text>
      <text className="retb-label" x="76" y="59">REPEAT BUYER</text>
      <text className="retb-label" x="76" y="88">HIGH VALUE</text>
      <text className="retb-label" x="76" y="117">AT RISK</text>
      <text className="retb-label" x="76" y="146">INACTIVE</text>
      <circle className="retb-open" cx="319" cy="25" r="6" />
      <circle className="retb-open" cx="319" cy="54" r="6" />
      <circle className="retb-open" cx="319" cy="83" r="6" />
      <circle className="retb-open retb-dash" cx="319" cy="112" r="6" />
      <circle className="retb-open retb-dash" cx="319" cy="141" r="6" />
    </svg>
  );
}

function AnalyticsVisual() {
  return (
    <svg className="ret-build-svg" viewBox="0 0 400 170" aria-hidden="true" focusable="false">
      <rect className="retb-panel" x="18" y="10" width="364" height="150" rx="9" />
      <path className="retb-line" d="M200 10V160M18 85H382" />
      <text className="retb-label retb-small" x="34" y="34">REPEAT PURCHASE RATE</text>
      <path className="retb-line" d="m34 67 25-8 24 4 25-17 25 6 25-20" />
      <circle className="retb-lime-fill" cx="158" cy="32" r="5" />

      <text className="retb-label retb-small" x="216" y="34">CUSTOMER LIFETIME VALUE</text>
      <path className="retb-line" d="m216 68 25-4 25-11 25 5 25-18 25 3" />
      <circle className="retb-lime-fill" cx="341" cy="43" r="5" />

      <text className="retb-label retb-small" x="34" y="109">RETURNING CUSTOMER REVENUE</text>
      <path className="retb-line" d="M34 146h22v-12h22v12h22v-25h22v25h22v-18h22" />
      <circle className="retb-lime-fill" cx="166" cy="128" r="5" />

      <text className="retb-label retb-small" x="216" y="109">FLOW REVENUE</text>
      <path className="retb-line retb-lime" d="m216 145 26-12 25 4 25-21 25 8 25-20" />
      <circle className="retb-lime-fill" cx="342" cy="104" r="5" />
    </svg>
  );
}

const visuals = {
  journey: JourneyVisual,
  automation: AutomationVisual,
  winback: WinbackVisual,
  products: ProductsVisual,
  segments: SegmentsVisual,
  analytics: AnalyticsVisual,
} as const;

export function RetentionWhatWeBuild() {
  const { eyebrow, heading, intro, cards } = retentionWhatWeBuildContent;

  return (
    <section className="ret-build" id="ret-what-we-build" aria-labelledby="ret-build-heading">
      <div className="ret-build-inner">
        <header className="ret-build-head">
          <p className="ret-build-eyebrow">{eyebrow}</p>
          <h2 id="ret-build-heading">
            <span>{heading[0]}</span>
            <span>{heading[1]}</span>
          </h2>
          <p>{intro}</p>
        </header>

        <ol className="ret-build-grid">
          {cards.map((card) => {
            const Visual = visuals[card.visual];
            return (
              <li className="ret-build-card" key={card.number}>
                <div className="ret-build-visual"><Visual /></div>
                <div className="ret-build-card-copy">
                  <p className="ret-build-category">{card.category}</p>
                  <h3>{card.title}</h3>
                  <p className="ret-build-description">{card.description}</p>
                </div>
                <div className="ret-build-test">
                  <span>TEST IDEA</span>
                  <p>{card.testIdea}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
