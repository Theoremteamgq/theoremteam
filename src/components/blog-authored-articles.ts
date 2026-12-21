import featured from "@/assets/blog-theorem-team-techbehemoths-awards-third-consecutive-year-2026-featured.png.asset.json";
import share from "@/assets/blog-theorem-team-techbehemoths-awards-third-consecutive-year-2026-share.png.asset.json";
import tb2026Ecommerce from "@/assets/techbehemoths-2026-ecommerce-development.png.asset.json";
import tb2026WebDesign from "@/assets/techbehemoths-2026-web-design.png.asset.json";
import tb2026Wordpress from "@/assets/techbehemoths-2026-wordpress.png.asset.json";
import type { BlogArticle } from "./blog-articles-data";

// Articles written by the owner for this site (not part of the HubSpot export).
// Wording is owner-supplied; do not rewrite it. Reading time is calculated from the body.
export type AuthoredBlogArticle = Omit<BlogArticle, "originalUrl" | "sourceTextHash" | "sourceCounts" | "sourceLinks"> & {
  authorRole: string;
  heroLabel: string;
  intro: string;
  section: string;
  cta: { heading: string; text: string; label: string };
  /** Owner-prioritised related articles; only slugs that exist are shown. */
  relatedSlugs: readonly string[];
};

export function blogReadingTime(bodyHtml: string): number {
  const words = bodyHtml.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 225));
}

const badge = (src: string, alt: string) =>
  `<figure class="blog-award-figure"><img src="${src}" alt="${alt}" width="970" height="763" loading="lazy" decoding="async"></figure>`;

const techBehemoths2026Body = `<p>Theorem Team has been named a winner in the 2026 TechBehemoths Awards, marking its third consecutive year of recognition by the international technology platform.</p>
<p>For 2026, Theorem Team has received recognition across three categories in Nigeria:</p>
<ul>
<li>E-Commerce Development — 2026 Winner</li>
<li>Web Design — 2026 Winner</li>
<li>WordPress — 2026 Winner</li>
</ul>
<p>This achievement continues a run that began in 2024 and continued in 2025. Winning across these three areas again makes this milestone particularly meaningful to our team.</p>
<p>It is not just another collection of award badges. It represents consistency, continued development, and the work that goes into <a href="/case-studies">delivering digital experiences for businesses</a>.</p>
<hr>
<h2 id="three-years-of-recognition">Three Years of Recognition</h2>
<p>Awards are exciting, but consistency is what makes this achievement special.</p>
<p>In 2024, Theorem Team received its first TechBehemoths Awards recognition. In 2025, we returned as winners across our three categories. Now, in 2026, we have achieved that recognition again.</p>
<p class="blog-milestone"><strong>2024 → 2025 → 2026</strong></p>
<p>Three consecutive years of TechBehemoths recognition.</p>
<p>For a growing agency building its reputation from Nigeria, reaching this milestone is something we genuinely appreciate.</p>
<p>It reminds us that building a company is not about a single successful project, a big announcement, or one moment of recognition. It is about showing up, learning, improving, and continuing to deliver meaningful work.</p>
<hr>
<h2 id="three-categories-three-areas-of-expertise">Three Categories. Three Areas of Expertise.</h2>
<p>The 2026 recognition covers three areas that represent important parts of Theorem Team's digital development work.</p>
<h3 id="e-commerce-development">1. E-Commerce Development</h3>
${badge(tb2026Ecommerce.url, "Theorem Team 2026 TechBehemoths E-Commerce Development Award Winner")}
<p><strong>2026 TechBehemoths Award Winner</strong></p>
<p>E-commerce development is at the centre of much of what we do.</p>
<p>We work with businesses to build and improve online stores, particularly within the Shopify ecosystem. But building an online store involves more than setting up products and choosing a theme.</p>
<p>It requires thoughtful architecture, user experience, product presentation, mobile responsiveness, performance, integrations, and a clear understanding of how customers shop.</p>
<p>Our work focuses on creating commerce experiences that help businesses present their products effectively and make purchasing easier for customers.</p>
<h3 id="web-design">2. Web Design</h3>
${badge(tb2026WebDesign.url, "Theorem Team 2026 TechBehemoths Web Design Award Winner")}
<p><strong>2026 TechBehemoths Award Winner</strong></p>
<p>A website is often one of the first meaningful interactions someone has with a business.</p>
<p>Good web design should communicate a brand's identity, make information accessible, create trust, and guide visitors towards meaningful actions.</p>
<p>We approach design with both the brand and the end user in mind.</p>
<p>From visual direction and page structure to responsive layouts and user experience, our goal is to create digital experiences that are purposeful, functional, and memorable.</p>
<h3 id="wordpress">3. WordPress</h3>
${badge(tb2026Wordpress.url, "Theorem Team 2026 TechBehemoths WordPress Award Winner")}
<p><strong>2026 TechBehemoths Award Winner</strong></p>
<p>WordPress remains an important part of the wider web development ecosystem.</p>
<p>Our recognition in this category reflects another area of our development experience: creating and working with websites built on WordPress.</p>
<p>Different businesses have different technical requirements. Understanding different platforms and their capabilities allows us to approach projects with the right tools and implementation strategy.</p>
<hr>
<h2 id="what-makes-the-2026-recognition-meaningful">What Makes the 2026 Recognition Meaningful?</h2>
<p>The TechBehemoths Awards are designed to recognise companies across different countries and technology service categories.</p>
<p>For its 2026 edition, TechBehemoths introduced a selection process combining public votes and its EXO Score.</p>
<p>According to the platform's published award rules, the final result is based on:</p>
<ul>
<li>50% public votes, representing support from clients, partners, and the wider community.</li>
<li>50% EXO Score, which considers company factors such as reviews, portfolio, verification, and track record.</li>
</ul>
<p>The recognition is therefore particularly meaningful because it brings together community support and an assessment of a company's professional profile.</p>
<p>For Theorem Team, being recognised again across three categories is a milestone we are proud to share.</p>
<hr>
<h2 id="a-thank-you-to-our-clients-team-and-community">A Thank You to Our Clients, Team, and Community</h2>
<p>Behind every website, every store launch, every redesign, and every digital product is a group of people who make the work possible.</p>
<p>To our clients: thank you for trusting us with your businesses, ideas, and projects. Every opportunity to work together contributes to our growth.</p>
<p>To our team: thank you for the creativity, problem-solving, technical execution, patience, and commitment that go into the work. Every contribution matters, whether it happens during a strategy session, a design review, a development sprint, or a project launch.</p>
<p>To our partners and everyone who has supported Theorem Team along the way: we appreciate you.</p>
<p>And to everyone who supported us through the awards process, your encouragement and votes mean a lot.</p>
<p>These recognitions belong to everyone who has played a part in the journey.</p>
<hr>
<h2 id="building-from-nigeria-working-beyond-borders">Building From Nigeria, Working Beyond Borders</h2>
<p><a href="/about">Theorem Team started with an ambition</a> to build a company around digital commerce, technology, design, and business growth.</p>
<p>Today, we continue to build from Nigeria while working towards opportunities across the global e-commerce market.</p>
<p>Our focus has grown beyond simply creating websites.</p>
<p>We work across <a href="/shopify-build">Shopify development</a>, <a href="/services/cro">conversion rate optimization</a>, <a href="/landing-pages">landing page design</a>, <a href="/services/retention">retention marketing</a>, and <a href="/ai-ecom">AI-powered e-commerce experiences</a>.</p>
<p>We believe a good digital experience should do more than look impressive. It should serve a business purpose, support its customers, and make it easier for the company to grow.</p>
<p>That belief continues to shape the work we take on and the capabilities we are developing.</p>
<hr>
<h2 id="three-consecutive-years-were-just-getting-started">Three Consecutive Years. We're Just Getting Started.</h2>
<p>2024 was a milestone.</p>
<p>2025 was a reminder to keep going.</p>
<p>2026 is another reason to raise our standards.</p>
<p>Winning the TechBehemoths Awards for the third consecutive year across E-Commerce Development, Web Design, and WordPress is an achievement worth celebrating.</p>
<p>But we see recognition as encouragement, not a finish line.</p>
<p>There are more businesses to help, more complex projects to take on, more products to build, and better digital experiences to create.</p>
<p class="blog-milestone"><strong>Three years. Three categories. One growing team.</strong></p>
<p>And we're just getting started.</p>
<hr>
<h2 id="explore-theorem-team">Explore Theorem Team</h2>
<p>Looking for a partner to build, redesign, or optimise your digital commerce experience?</p>
<p>Explore our Shopify development, CRO, and e-commerce services, or <a href="/build-with-us">get in touch with our team</a>.</p>
<p class="blog-signoff"><strong>Theorem Team</strong><br>Design. Speed. Conversion. Retention.</p>`;

export const authoredBlogArticles: readonly AuthoredBlogArticle[] = [
  {
    slug: "theorem-team-techbehemoths-awards-third-consecutive-year-2026",
    title: "Theorem Team Wins TechBehemoths Awards for the Third Consecutive Year Across Three Categories",
    seoTitle: "Theorem Team Wins TechBehemoths Awards 2026 — Third Consecutive Year",
    description: "Theorem Team wins the 2026 TechBehemoths Awards in E-Commerce Development, Web Design and WordPress, marking three consecutive years of recognition.",
    author: "Remilekun Adeagbo",
    authorRole: "Founder, Theorem Team",
    heroLabel: "COMPANY NEWS / AWARDS",
    section: "Company News / Awards",
    intro: "Three consecutive years. Three award categories. One team committed to building better digital experiences.",
    publishDate: "2026-12-22",
    tags: ["Theorem Team", "TechBehemoths", "Awards 2026", "E-Commerce Development", "Web Design", "WordPress", "Nigeria", "Shopify Agency"],
    featuredImage: {
      src: featured.url,
      shareSrc: share.url,
      alt: "Three 2026 TechBehemoths Awards winner badges for Theorem Team — E-Commerce Development, Web Design and WordPress — marking three consecutive years of recognition from 2024 to 2026",
      width: 2400,
      height: 1400,
    },
    readingTime: blogReadingTime(techBehemoths2026Body),
    // The contents list is the owner-supplied set of main sections.
    headings: [
      { id: "three-years-of-recognition", text: "Three Years of Recognition", level: 2 },
      { id: "three-categories-three-areas-of-expertise", text: "Three Categories. Three Areas of Expertise.", level: 2 },
      { id: "what-makes-the-2026-recognition-meaningful", text: "What Makes the 2026 Recognition Meaningful?", level: 2 },
      { id: "a-thank-you-to-our-clients-team-and-community", text: "A Thank You to Our Clients, Team, and Community", level: 2 },
      { id: "building-from-nigeria-working-beyond-borders", text: "Building From Nigeria, Working Beyond Borders", level: 2 },
      { id: "three-consecutive-years-were-just-getting-started", text: "Three Consecutive Years. We're Just Getting Started.", level: 2 },
    ],
    bodyHtml: techBehemoths2026Body,
    relatedSlugs: [
      "theorem-team-named-a-top-shopify-company-in-nigeria-by-clutch-in-2026",
      "theorem-team-named-leading-ecommerce-growth-cro-agency-2026-by-mea-markets",
      "theorem-team-recognized-by-clutch-with-three-new-2026-awards",
      "why-theorem-team-is-one-of-the-best-global-shopify-agencies-for-dtc-brands",
    ],
    cta: {
      heading: "BUILD SOMETHING WITH US.",
      text: "Looking for a team to build or improve your digital commerce experience?",
      label: "BUILD WITH US",
    },
  },
];
