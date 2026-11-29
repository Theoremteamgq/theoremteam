<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application conventions
- Keep the single-page agency hero on the index route, with presentation styles in the global semantic design system; this keeps the requested experience focused and reusable.
- Use the shared project button variants for enquiry actions; their destination must be supplied by the owner rather than guessed.
- Isolate the partner credential in a reusable presentation component using the uploaded asset pointer; this preserves original artwork independently of the headline icon.
- Keep the decorative commerce illustration separate from the hero messaging in a responsive grid; this prevents floating graphics from shifting text alignment and keeps illustrated data distinct from business claims.
- Keep the hero project wall in a separate presentation component with a curated screenshot list and duplicated CSS animation segments; this preserves the messaging layout and enables seamless opposing loops. Retain the current illustration until owner-supplied project screenshots are available, rather than inventing client work.
- Present the platform/tool section in a separate CSS marquee component with duplicated hidden sequences and a wrapping reduced-motion layout; this keeps opposing loops seamless and the accessible logo list readable without claiming partnerships.
- Keep the services section in its own presentation component with a static five-service list on a 6-column grid (2 wide + 3 narrow); card CTAs open the shared enquiry dialog until the owner supplies destinations.
- Keep the site navigation in its own client component (src/components/site-nav.tsx) with CSS-only glass styling; links point to on-page anchors and the CTA opens the shared enquiry dialog until real pages and destinations exist.
- Keep the recognition section in its own presentation component fed by a curated owner-supplied badge list (src/components/award-badges.ts) with duplicated marquee sequences; never render placeholder tiles or invented awards, since the badge artwork is the claim itself.
- Keep the trust strip in its own presentation component (src/components/trust-strip.tsx) with official logo assets and no invented ratings, counts or certifications; review stars are decorative labels only.
- Keep Selected Work in a separate editorial list component with owner-supplied project data; Case Studies (/case-studies) is a filterable 3-column grid fed by src/components/case-studies-data.ts (tested); cards link to /case-studies/$slug, which hides sections lacking owner-supplied content.
- Keep the About homepage preview in its own story-and-founder component using an asset pointer derived from the supplied founder photograph and a separate coming-soon About dialog; this avoids invented people and confusing company navigation with project enquiries.
- Keep client reviews in their own marquee component fed by owner-supplied testimonials (src/components/client-reviews-data.ts) with verbatim wording and initials avatars unless real reviewer photos are supplied; no platform logos there.
- Keep the FAQ (src/components/faq-section.tsx, data in faq-data.ts) and Final CTA as the last two homepage sections; owner-supplied FAQ copy verbatim, one item open at a time, CTA opens the shared enquiry dialog and shows no invented stats.
- Final CTA figures live in a tested data module so reference stats never replace owner figures.
- Keep video testimonials in their own component fed by owner-supplied entries (video-testimonials-data.ts); hidden while empty, YouTube thumbnail until clicked, then a modal player — never invented clients.
- Keep the homepage footer in its own component using existing section anchors, real route links, and explicit coming-soon dialogs for unpublished pages; keep newsletter signup and social destinations inactive until owner-supplied delivery and URLs are available, so no subscription or navigation success is fabricated.
- Keep the footer OFFICIAL PARTNER block to owner-supplied partner artwork only (Shopify, Lovable, Klaviyo) rendered as single-ink monochrome pointers; never add a partner mark or programme name the owner has not supplied.
- Keep the homepage client logo wall fed by owner-supplied genuine client logos (src/components/client-logos-data.ts), hidden while empty; reference-image brands are never used, since a logo implies a client relationship.
- Keep the About page at /about with its hero in src/components/about-hero.tsx and owner-supplied figures in about-hero-data.ts (tested); shared nav/footer hash links use /#anchor so they work from any page.
- Keep the About page Our Story section in src/components/our-story-section.tsx, reusing the founder portrait asset and companyOrigin data; reveal motion is CSS scroll-timeline only, skipped under reduced motion.
- The whole site, About page included, uses only the existing Bricolage Grotesque system (Instrument Serif italic as rare accent); never add a monospace or other font family.
- Keep the About page How We Work timeline in src/components/how-we-work-section.tsx after Our Story; CSS scroll-timeline motion only, skipped under reduced motion.
- Keep the About Team section in src/components/team-section.tsx with owner-supplied members in team-data.ts; initials placeholders until real photos are supplied, never generated faces.
- Legal pages render owner-supplied markdown from src/content/legal/*.md through src/components/legal-page.tsx; old legal URLs 301-redirect via beforeLoad routes, so wording stays verbatim and editable in one place.
- Contact stays at /contact. BUILD WITH US links to /build-with-us; validated answers save privately via a server function before HubSpot mounts. FREE AUDIT and service cards retain their dialog.
- Keep the full FAQ at /faq with owner-supplied answers in faq-page-data.ts and a single shared accordion state; this preserves the homepage preview and closes the previous answer across categories.
- Keep ROI math in src/lib/roi-calculator.ts with numeric tests; Resources menus link to /roi-calculator.
- Audit forms share validation for safe private saves.
- Shopify Build page: /shopify-build, hero in shopify-build-hero.tsx.
- Blog at /blog, hero in blog-hero.tsx; its signup saves to newsletter_subscribers (insert-only server fn), separate from the still-inactive footer signup.

- Render the AI Ecom build-section character from its transparent asset pointer with CSS-only looping motion and a reduced-motion stop; this preserves the artwork and keeps motion separate from service copy.
- Keep the AI Ecom comparison in a separate semantic table component with a horizontally scrollable wrapper; this preserves row-header associations and the highlighted column on mobile.
- Retention service page lives at /services/retention; its hero reuses the .aie-hero layout classes and shows the owner-supplied workflow artwork as a background-removed asset pointer, so the artwork stays exact and never re-drawn in code.
- Keep the Retention hero's platform marks in their own data module and marquee component (src/components/retention-platforms-data.ts, src/components/retention-platforms.tsx) as single-ink asset pointers for the platforms the owner has named; never add a platform mark the owner has not supplied.
- Keep CRO results in an owner-supplied asset data module and a three-segment native-scroll showcase; frame-based movement shares the manual scroll position, pauses for interaction, and stops under reduced motion so evidence stays authentic and accessible.
- Keep the CRO problem section separate from result evidence, with static custom interface illustrations and a 3/2/1-column grid; illustrative metrics describe problems, never client performance.
- Website emails: Resend via src/lib/email (see src/lib/email/AGENTS.md).
- "Chat with us" CTAs open the official HubSpot widget via src/lib/hubspot-chat.ts (loadImmediately false, load/open on click, html.hs-chat-open CSS gate + remove on close) so no floating launcher ever shows.
- Blog listing cards live in src/components/blog-posts-data.ts (tested) and link to the existing live theoremteam.net/blogandresources URLs; brand marks only from supplied assets, otherwise neutral topic icons.
