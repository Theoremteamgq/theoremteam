import candyStore from "@/assets/case-2-kids-candy-product.png.asset.json";
import shopify from "@/assets/platform-shopify.webp.asset.json";
import figma from "@/assets/platform-figma.svg.asset.json";
import replo from "@/assets/platform-replo.svg.asset.json";

export const landingHero = {
  eyebrow: "SHOPIFY LANDING PAGES",
  heading: ["THE LANDING PAGE AGENCY", "BUILT TO TURN TRAFFIC INTO SALES."],
  copy: "We design and build Shopify landing pages around your offer, your audience, and the action that matters most — so the traffic you already paid for has a better chance of converting.",
  primaryLabel: "BUILD YOUR LANDING PAGE",
  secondaryLabel: "FREE AUDIT",
  proof: "SHOPIFY-FIRST · STRATEGY-LED · BUILT FOR CONVERSION",
  visual: {
    src: candyStore.url,
    alt: "Products from 2 Kids Candy Store's landing page revamp by Theorem Team",
    caption: "2 Kids Candy Store · Landing Page Revamp",
    caseStudySlug: "2-kids-candy-store",
  },
} as const;

export const landingPainPoints = {
  heading: ["MORE TRAFFIC.", "SAME SALES."],
  intro: "Your campaigns can bring people to the page. But if the page doesn't immediately communicate the offer, build trust, and make the next step obvious, more traffic won't fix the problem.",
  cards: [
    {
      title: ["TRAFFIC LANDS.", "CUSTOMERS DON'T."],
      body: "Your campaigns are generating clicks, but the landing page isn't doing enough to turn that attention into action.",
      visual: "traffic",
    },
    {
      title: ["THE PAGE SAYS", "TOO MUCH."],
      body: "Too many messages, sections, products, and distractions make it harder for customers to understand what they should do next.",
      visual: "messages",
    },
    {
      title: ["THE PAGE LOOKS GOOD.", "BUT DOESN'T SELL."],
      body: "A polished design is not automatically a high-converting experience. The offer, structure, proof, and CTA all need to work together.",
      visual: "offer",
    },
  ],
} as const;

export const landingProcess = {
  heading: ["INSIDE THE PROCESS THAT", "TURNS TRAFFIC INTO CUSTOMERS."],
  intro: "Every landing page starts with the offer, the audience, and the action the page needs to earn. We structure, design, build, and check the experience around that goal.",
  steps: [
    {
      n: "01",
      title: "STRATEGY & RESEARCH",
      body: "We understand your offer, audience, traffic source, customer intent, and conversion goal before designing the page.",
      items: ["Offer Research", "Audience & Intent", "Traffic Source", "Conversion Goal"],
      visual: "research",
    },
    {
      n: "02",
      title: "STRUCTURE & WIREFRAMES",
      body: "We map the page hierarchy, messaging, proof, objections, CTA placement, and customer journey.",
      items: ["Page Hierarchy", "Messaging", "Proof & Objections", "CTA Placement", "Customer Journey"],
      visual: "wireframe",
    },
    {
      n: "03",
      title: "DESIGN & BUILD",
      body: "We turn the strategy into a polished Shopify landing page designed around your brand and built for desktop and mobile.",
      items: ["UI Design", "Shopify Implementation", "Responsive Layouts", "Replo Where Needed"],
      visual: "design",
    },
    {
      n: "04",
      title: "TEST & LAUNCH",
      body: "We review the page across devices, check the experience, fix friction, and prepare the page for launch.",
      items: ["Device Testing", "Experience Review", "Friction Fixes", "Launch Preparation"],
      visual: "qa",
      checks: ["Mobile", "Forms", "CTAs", "Analytics"],
    },
  ],
} as const;

export const landingOffers = [
  {
    cat: "CAMPAIGN PAGES",
    title: "Pages Built Around The Campaign",
    body: "Landing pages designed specifically for paid campaigns, promotions, launches, and seasonal traffic.",
    incl: "Campaign-focused structure, responsive design, strong CTA hierarchy, and Shopify implementation.",
    v: "scratch",
    visual: { finalCta: "Take action" },
  },
  {
    cat: "PRODUCT LANDING PAGES",
    title: "Pages Built To Sell A Product",
    body: "Focused product experiences that communicate value, handle objections, build trust, and move customers toward purchase.",
    incl: "Product storytelling, benefits, social proof, objections, CTA structure, and Shopify integration.",
    v: "custom",
    visual: { cap: "Product landing page", rows: ["Product story", "Benefits", "Reviews"] },
  },
  {
    cat: "OFFER PAGES",
    title: "Pages Built Around The Offer",
    body: "Dedicated experiences for bundles, discounts, limited-time offers, subscriptions, and special promotions.",
    incl: "Offer hierarchy, urgency, product presentation, trust elements, and conversion-focused sections.",
    v: "flex",
    visual: { cap: "Offer page", chips: ["Bundle", "Urgency", "Reviews", "FAQ", "+ Add section"], meta: "Shopify-ready sections ✓" },
  },
  {
    cat: "COLLECTION LANDING PAGES",
    title: "Pages Built To Help Customers Choose",
    body: "Curated shopping experiences that help customers understand a collection and find the right product faster.",
    incl: "Collection storytelling, product grouping, navigation, merchandising, and mobile optimization.",
    v: "plus",
    visual: { core: "Collection", groups: [["Story", "Products", "Filters"], ["Navigation", "Mobile", "CTA"]] },
  },
  {
    cat: "LEAD GENERATION PAGES",
    title: "Pages Built To Capture Demand",
    body: "Focused pages designed to turn traffic into leads, email subscribers, applications, or other valuable actions.",
    incl: "Clear messaging, form strategy, trust elements, CTA hierarchy, and responsive implementation.",
    v: "headless",
    visual: { core: "Lead capture", groups: [["Form", "CTA"]], link: "→" },
  },
  {
    cat: "REPLO LANDING PAGES",
    title: "Pages Built For Fast Iteration",
    body: "Flexible Shopify landing pages built with Replo when speed, experimentation, and campaign flexibility matter.",
    incl: "Custom sections, responsive layouts, reusable components, and Shopify-ready implementation.",
    v: "custom",
    visual: { cap: "Replo · Landing page", rows: ["Custom section", "Responsive layout", "Reusable block"] },
  },
] as const;

export const landingStack = [
  { name: "Shopify", cat: "Ecommerce Platform", src: shopify.url, mark: "wide", body: "The foundation for the storefront and customer journey." },
  { name: "Figma", cat: "Design", src: figma.url, mark: "symbol", body: "Where we structure and design the landing-page experience before development." },
  { name: "Replo", cat: "Shopify Page Builder", src: replo.url, mark: "wide", body: "For flexible landing pages, custom sections, and fast campaign iteration." },
] as const;

export const landingComparison = {
  heading: ["WHY NOT JUST BUILD", "ANOTHER LANDING PAGE?"],
  intro: "A landing page should have a commercial job. We build around that job from the beginning.",
  firstColumn: "Template Builder",
  rows: [
    { label: "What gets built", free: "A page from an existing template.", agency: "A page based on the brief.", us: "A landing experience built around your offer, audience, and goal." },
    { label: "How it's structured", free: "Sections selected from a library.", agency: "Standard page hierarchy.", us: "Strategy-led structure built around customer intent." },
    { label: "Design", free: "Template customization.", agency: "Design based on the project brief.", us: "Custom experience built around the brand and customer." },
    { label: "Mobile", free: "Responsive by default.", agency: "Checked before launch.", us: "Designed around the mobile shopping experience." },
    { label: "After launch", free: "Publish and move on.", agency: "Project complete.", us: "Built with iteration and optimization in mind." },
  ],
} as const;

export const landingFaqItems = [
  { q: "What makes a landing page different from a normal Shopify page?", a: "A landing page is built around one audience, offer, and desired action. Unlike a general store page, it removes unnecessary distractions and focuses the message, proof, and CTA on a specific conversion goal." },
  { q: "Do you build Shopify landing pages?", a: "Yes. We design and build focused Shopify landing pages for campaigns, products, offers, collections, lead generation, and other specific customer journeys." },
  { q: "Do you use Replo?", a: "Yes, when it fits the project. We use Replo for flexible Shopify landing pages, custom sections, responsive layouts, and faster campaign iteration." },
  { q: "Can you design the landing page from scratch?", a: "Yes. We can handle strategy, wireframes, design, and Shopify implementation, creating the page around your brand, offer, audience, and conversion goal." },
  { q: "Can you work with our existing Shopify store?", a: "Yes. We can build within your existing Shopify setup and keep the landing page aligned with your products, brand, storefront, and customer journey." },
  { q: "Can you build pages specifically for paid traffic?", a: "Yes. We can shape the page around the campaign message, audience intent, and offer so the experience feels consistent with the ad that brought the visitor there." },
  { q: "Can you build product landing pages?", a: "Yes. Product landing pages can focus on benefits, product storytelling, social proof, objections, trust, and a clear path toward purchase." },
  { q: "Can you build campaign and promotional pages?", a: "Yes. We build pages for paid campaigns, launches, promotions, seasonal traffic, bundles, discounts, subscriptions, and other focused offers." },
  { q: "Will the landing page work on mobile?", a: "Yes. Mobile is considered throughout design and development. We review the layout, messaging, forms, CTAs, and overall experience across smaller screens before launch." },
  { q: "Can you redesign an existing landing page?", a: "Yes. We can review the current page, identify friction in the message, structure, proof, mobile experience, and CTA, then redesign and rebuild the areas that need improvement." },
  { q: "How long does a landing page take to build?", a: "The timeline depends on the scope, content, design requirements, functionality, and feedback cycles. We define the expected timeline after understanding the page and what it needs to achieve." },
  { q: "Can you help structure the page before design?", a: "Yes. Structure comes before visual design. We map the hierarchy, messaging, proof, objections, CTA placement, and customer journey through wireframes." },
  { q: "Can the landing page use our existing Shopify products?", a: "Yes. We can connect the experience to your existing Shopify products and collections while presenting them in a way that supports the page's specific goal." },
  { q: "Can you build multiple landing pages for different campaigns?", a: "Yes. We can create a consistent system for multiple pages while adapting each page's message, offer, proof, and CTA to its campaign and audience." },
  { q: "How do you measure whether the page is performing?", a: "Measure the action the page was built to earn, such as purchases, leads, sign-ups, or applications. Analytics can then be used to review conversion behavior and identify opportunities for iteration." },
] as const;

export const landingFinalCta = {
  eyebrow: "READY TO BUILD?",
  heading: "YOUR TRAFFIC DESERVES A BETTER LANDING PAGE.",
  copy: "Tell us what you're selling, where your traffic is coming from, and what you want customers to do next. We'll build the page around it.",
  primaryLabel: "BUILD YOUR LANDING PAGE",
  secondary: { label: "BOOK A DISCOVERY CALL", href: "https://meetings-eu1.hubspot.com/theorem" },
  proof: "SHOPIFY-FIRST · STRATEGY-LED · BUILT FOR CONVERSION",
} as const;
