## Blog architecture
- Blog at /blog uses blog-hero.tsx; all three newsletter forms (blog hero, blog section card, footer) subscribe via Loops to the "Conversion Crusaders" list (src/lib/loops.server.ts), looked up by name at runtime, never Resend.
- Blog cards in blog-posts-data.ts combine owner-supplied visuals with 21 verbatim HubSpot articles in blog-articles-data.ts (tested). /blog/$slug renders the full source body, metadata and supplied featured artwork; old /blogandresources URLs redirect internally. Never rewrite source copy or use external article links.

## Identity intro
- Identity intro uses unmodified logos and a pre-paint server-time boot script; LaunchLock keeps Outlet mounted but inert before the absolute launch timestamp, then mounts the unchanged intro. Server time plus performance.now elapsed time prevents device-clock bypass; storage only gates normal post-launch visits.
