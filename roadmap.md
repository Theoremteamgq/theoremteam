# Current work

## Bachs webhook and Elements checkout
- [x] Add /api/public/webhooks/bachs while keeping the original webhook address; both share signature verification and acknowledge signed events.
- [x] Add branded Bachs Elements checkout after the emailed application, keep approved server-side USD prices and safe session reuse.
- [x] Verify a real live embedded checkout on desktop and phone without paying; test readiness, retries, and unsigned-request rejection.
- [ ] Publish the changes to make https://theoremteam.lovable.app/api/public/webhooks/bachs reachable (awaiting owner publishing approval).
- [ ] After publishing, enable the existing endpoint in Bachs and retry missed payment events since December 11 (awaiting Bachs dashboard access; API read was rejected).

## Awaiting supplied artwork
- [ ] Replace the screenshot-cropped Clutch logo when the owner supplies its official file.
