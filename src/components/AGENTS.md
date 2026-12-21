## Blog architecture
- Blog at /blog uses blog-hero.tsx; all three newsletter forms (blog hero, blog section card, footer) subscribe via Loops to the "Conversion Crusaders" list (src/lib/loops.server.ts), looked up by name at runtime, never Resend.
- Blog cards in blog-posts-data.ts combine owner-supplied visuals with the verbatim HubSpot articles in blog-articles-data.ts and owner-written articles in blog-authored-articles.ts (both tested); new articles go in the authored file and reuse the same template, since the HubSpot file is a generated export. /blog/$slug renders the full source body, metadata and supplied featured artwork; old /blogandresources URLs redirect internally. Never rewrite source copy or use external article links.

## Identity intro
- Render Outlet directly without a launch gate, clock request or identity intro so visitors and crawlers reach page content immediately.
