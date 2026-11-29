## Blog architecture
- Blog at /blog uses blog-hero.tsx and the existing insert-only newsletter signup; the footer signup remains separate and inactive.
- Blog cards in blog-posts-data.ts combine owner-supplied visuals with 21 verbatim HubSpot articles in blog-articles-data.ts (tested). /blog/$slug renders the full source body, metadata and supplied featured artwork; old /blogandresources URLs redirect internally. Never rewrite source copy or use external article links.
