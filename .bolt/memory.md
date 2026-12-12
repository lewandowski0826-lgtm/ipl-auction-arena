# Project memory

## Product intent & audience

- **IPL Auction Arena**: multiplayer cricket auction simulator web app; up to 12 human participants on mobile/tablet/desktop browsers.
- Premium, production-quality feel; sports-broadcast-meets-premium-gaming vibe — not a generic SaaS dashboard.
- Frontend-only with labelled mock data; nothing claims cross-device sync. Architecture prepared for future Supabase backend (types/mock data layer structured for it).
- Built screens: Landing, Create Auction (Classic IPL / Custom), Join Auction, Waiting Room, and the **Live Auction Room**.

## Brand personality & voice

- Sophisticated, premium, broadcast-style; dramatic but restrained (gold-on-dark, cinematic copy like "The Gavel Falls. Legends Are Bought.").
- Typographic logo with custom auction/gavel-inspired icon; no official IPL or franchise logos; franchises identified by text/colours only.
- No emoji in UI — use lucide-react icons to match the premium look.

## Visual design & UX direction

- Dark navy/charcoal background, subtle stadium-floodlight atmosphere, gold accents, crisp white typography, restrained gradients, glass-like panels, Framer Motion micro-interactions.
- Live Auction Room layout: top nav (logo, room code, pulsing LIVE status pill, manager count, exit with confirm step); large player spotlight (initials portrait card, name, country, role, batting/bowling chips, base price, stats); bidding panel (current bid, leading franchise, countdown turning red in last 5s, increment selector +10/20/50/100, prominent gold BID button showing next-bid amount, full-panel SOLD/UNSOLD overlay); franchise sidebar (purse, squad, overseas counts, purse burn-down bars, "Leading" badge); activity feed (bids/sales/unsold with amounts + timestamps); clearly separated auctioneer console (Next Player, Pause/Resume, Mark Sold/Unsold, queue upcoming players).
- Mobile: panels collapse into vertical layout; current player and bidding controls stay one-hand prominent; tapping a franchise in the sidebar bids as that team (doubles as bid confirmation on mobile).
- Avoid cookie-cutter SaaS dashboard aesthetics.

## Decisions, constraints & rationale

- Stack: React, TypeScript, Vite, Tailwind CSS, lucide-react, Framer Motion; no other UI/icon/theme packages. Custom hash router (no router dependency). Path alias `@/` → `src/` (per `.bolt/prompt`).
- Auction engine lives in a separate hook/module from UI components so a future multiplayer backend swaps the data source without touching screens.
- Classic mode: 10 IPL franchises; Custom mode: 2–12 custom franchises; up to 12 managers distributed across franchises (no hardcoded one-manager-per-franchise assumption; UI flags co-management).
- Room code is 6 characters; Join page auto-formats input.
- Waiting room "Start Auction" opens the live room; landing/Create/Join/Waiting screens preserved.
- Room actions (bids, sold/unsold, pause, next player) are local-only mock demonstrations; budgets and squads update in memory instantly.
- Valid phase type includes `'available'`; production build and typecheck pass.
- **Supabase audit (read-only) complete**: hosted project link is live and reachable (PostgreSQL 17.12, empty public schema, no migrations). `@supabase/supabase-js` v2.57.4 installed in dependencies, but **no client code exists in the app** — all Supabase mentions are "backend later" comments. Standard Bolt env vars (`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_DB_URL`) exist at platform level but aren't visible in sandbox shell; no local `.env` file. Values/presence never printed — keep it that way; env vars are platform-injected, no manual setup needed.

## Open questions & assumptions

- Next backend step (awaiting user go-ahead): create schema (auctions, franchises, participants, players, bids) with row-level security, then swap mock data layer for Supabase-backed rooms to enable cross-device multiplayer.
- Auth/secure storage requirements not yet defined — none implemented; no secrets stored.
- Real-time bidding flow, player pool scope, and timer mechanics beyond the mock demo unresolved until multiplayer phase.
- How auctioneer role is assigned/verified in multiplayer (currently host-only by local convention) is undecided.