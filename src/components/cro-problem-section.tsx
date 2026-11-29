function InterfaceFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg className="cro-problem-svg" viewBox="0 0 320 220" aria-hidden="true" focusable="false">
      <rect className="crop-panel" x="14" y="24" width="292" height="178" rx="8" />
      <path className="crop-line" d="M14 55H306" />
      {[28, 38, 48].map((x) => <circle className="crop-muted-fill" key={x} cx={x} cy="40" r="2.5" />)}
      <text className="crop-label crop-muted-text" x="65" y="44">{label}</text>
      {children}
    </svg>
  );
}

function RisingCosts() {
  return (
    <InterfaceFrame label="ADS MANAGER">
      <rect className="crop-panel" x="28" y="69" width="126" height="118" rx="5" />
      <rect className="crop-accent-panel" x="164" y="69" width="128" height="118" rx="5" />
      <text className="crop-label" x="39" y="88">COST PER CLICK</text>
      <text className="crop-value" x="39" y="115">↑ 53%</text>
      <text className="crop-label" x="175" y="88">CONVERSION RATE</text>
      <text className="crop-value" x="175" y="115">→ 0.6%</text>
      <path className="crop-axis" d="M39 135V176H143M175 135V176H280" />
      <path className="crop-line crop-chart" d="M40 168C68 163 80 155 96 143S125 126 141 121" />
      <path className="crop-line crop-lime-line" d="m176 153 19 2 21-3 22 2 19-1 21 1" />
    </InterfaceFrame>
  );
}

function UnprioritizedTests() {
  return (
    <InterfaceFrame label="TEST BACKLOG">
      <rect className="crop-panel" x="28" y="70" width="133" height="115" rx="5" />
      <text className="crop-label crop-muted-text" x="40" y="90">TEST #20</text>
      <text className="crop-label crop-bold" x="40" y="109">BUTTON COLOUR</text>
      <rect className="crop-lime-fill" x="40" y="121" width="109" height="22" rx="4" />
      <text className="crop-label crop-bold" x="94" y="135" textAnchor="middle">BUY NOW</text>
      <text className="crop-label crop-muted-text" x="40" y="165">NO PRIORITY SET</text>
      {[
        { label: "PRICING", y: 70 },
        { label: "BUNDLES", y: 116 },
      ].map((item) => (
        <g key={item.label}>
          <rect className="crop-backlog" x="175" y={item.y} width="117" height="34" rx="5" />
          <text className="crop-label" x="233" y={item.y + 21} textAnchor="middle">{item.label}</text>
        </g>
      ))}
      <path className="crop-axis crop-dash" d="M190 170H277" />
    </InterfaceFrame>
  );
}

function InconclusiveTest() {
  return (
    <InterfaceFrame label="A/B TEST: NEW HEADLINE">
      <text className="crop-label crop-muted-text" x="30" y="82">RUNNING FOR:</text>
      {[1, 2, 3, 4].map((week, index) => (
        <g key={week}>
          <rect className="crop-week" x={30 + index * 66} y="94" width="59" height="24" rx="4" />
          <text className="crop-label crop-bold" x={59 + index * 66} y="109" textAnchor="middle">WEEK {week}</text>
        </g>
      ))}
      <text className="crop-label crop-muted-text" x="30" y="141">CONFIDENCE</text>
      <rect className="crop-panel" x="30" y="151" width="258" height="12" rx="6" />
      <rect className="crop-lime-fill" x="31" y="152" width="102" height="10" rx="5" />
      <path className="crop-line crop-dash" d="M268 143V171" />
      <text className="crop-label crop-muted-text" x="30" y="184">INSUFFICIENT DATA</text>
    </InterfaceFrame>
  );
}

const problems = [
  { title: ["AD COSTS KEEP RISING.", "CONVERSIONS DON'T."], description: "Every click costs more, but your store converts like last year.", Visual: RisingCosts },
  { title: ["YOU TEST BUTTON COLOURS.", "THE BIG WINS GO UNTESTED."], description: "Offers, pricing, product pages, and bundles move revenue. They deserve better testing.", Visual: UnprioritizedTests },
  { title: ["TESTS RUN FOR WEEKS.", "THEN PROVE NOTHING."], description: "No clear hypothesis, not enough traffic, weak measurement. Weeks later, no winner.", Visual: InconclusiveTest },
] as const;

export function CroProblemSection() {
  return (
    <section className="cro-problem" aria-labelledby="cro-problem-heading">
      <div className="cro-problem-inner">
        <header className="cro-problem-head">
          <p className="cro-problem-eyebrow">YOUR PROBLEM</p>
          <h2 id="cro-problem-heading">SOUND FAMILIAR?</h2>
          <p className="cro-problem-intro">Your traffic gets more expensive every month. Your store hasn't kept up. Here's where most brands leave money on the table.</p>
        </header>
        <ul className="cro-problem-grid">
          {problems.map(({ title, description, Visual }) => (
            <li className="cro-problem-card" key={title[0]}>
              <div className="cro-problem-visual"><Visual /></div>
              <h3>{title.map((line) => <span key={line}>{line}</span>)}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}