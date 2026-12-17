# AGENTS.md: Coffee Crossing HQ

Instructions for Codex (ChatGPT) and any other coding agent. You need no other tools or accounts beyond git and Node 18+ (or Python 3) on your own machine.

## What this is
Coffee Crossing HQ is a single-page web app (PWA) for Coffee Crossing: store ordering, warehouse picking, and corporate reporting. It is a **demo/prototype** today: all data lives in the browser (localStorage, key prefix `cc7_`) and the sign-ins are fake demo accounts. Live site: https://borowski-os.github.io/coffee-crossing-hq/

Ownership is moving from Brad Borowski (Borowski-OS) to Daniel: see TRANSFER.md. Business contacts: Alan (alanb@coffeecrossing.com) and Jess (jessf@coffeecrossing.com). Daniel is the developer working with this repo.

## Structure
```
index.html              The entire app: HTML + CSS + JS in one file (fonts embedded as base64 in the first <style>). ~2.0 MB.
sw.js                   Service worker (network-first, offline fallback). Bump the cache name (currently `cchq-v2`) when you add/rename cached files.
manifest.webmanifest    PWA manifest (name, icons, theme color #FFCD01).
icon-*.png, apple-touch-icon.png   App icons.
.nojekyll               Keeps GitHub Pages from processing files. Do not delete.
scripts/serve.mjs       Local server:  node scripts/serve.mjs  ->  http://localhost:8080
scripts/check.mjs       Test:          node scripts/check.mjs  (must pass before every push)
README.md, SETUP-CHECKLIST.md, ROADMAP.md, TRANSFER.md   Human docs. TRANSFER.md lists every dependency and how to move to your own accounts.
```
Inside `index.html` (search for these): `USERS` (demo logins), `ROLE_TABS` (which tabs each role sees), `SV="cc7_"` (storage prefix), `vLogin()`, `go(view)`, `save()` (writes DB to localStorage), Settings panel (optional auto-send endpoint for orders).

Roles: `store` (order, history, audit), `warehouse` (warehouse), `corporate` (order, history, warehouse, insights, staffing, ideas).

Demo logins (fake, safe to be public): manager@coffeecrossing.demo / store123, warehouse@coffeecrossing.demo / pick123, corporate@coffeecrossing.demo / brew123.

## Brand rules (apply to anything you design or restyle)
- **Montserrat only** for all type. The page embeds Montserrat (latin, weights 400-700) as base64 in the first `<style>`. Do not add any other font.
- Warm neutrals with **gold and bronze** accents. Current page palette uses Coffee Crossing yellow `#FFCD01`, cream `#f6f4ee`, charcoal `#292929`; keep that warm feel.
- Logos are **solid black or solid white** only, never recolored, outlined or gradient.
- Do not invent logos or copy. Ask Brad for assets.

## How to make changes
1. Edit `index.html` directly (no build step, no framework, no dependencies). Keep it a single self-contained file that works from file:// and GitHub Pages.
2. Run it locally: `node scripts/serve.mjs` (or `python3 -m http.server 8080`) and open http://localhost:8080. Use a private window or clear localStorage when testing first-run behavior.
3. Never put real customer data, real passwords, API keys or tokens in the repo. The page is public.
4. When you change cached files or the app shell, bump the cache name in `sw.js` (for example `cchq-v2` -> `cchq-v3`) so installed apps refresh.
5. Keep changes small and tell the owner what changed in plain words.

## How to test
`node scripts/check.mjs` verifies: required files exist, manifest and icons are valid, the app script parses, no secrets/tokens appear, demo-only credentials are the only passwords, service-worker file list resolves. Then click through all three roles manually in the browser (store: place an order; warehouse: see it; corporate: all tabs).

## How to deploy (GitHub Pages)
Pages serves branch `main`, folder `/` (legacy build, no workflow). To publish:
```
node scripts/check.mjs && git add -A && git commit -m "what changed" && git push origin main
```
It is live in about a minute at the URL above. To check: `curl -sI https://borowski-os.github.io/coffee-crossing-hq/ | head -1` should say 200, and view-source should contain your change. If it did not update, hard refresh (the service worker caches the page).

## Where the live URL appears
The live URL (`https://borowski-os.github.io/coffee-crossing-hq/`) is written in this file, README.md and scripts' docs. After the repo moves to a new owner (see TRANSFER.md) update those to the new Pages URL. Orders with no auto-send endpoint go by email to `WAREHOUSE_EMAIL` (warehouse@coffeecrossing.com, near line 346 of index.html); confirm that address is right.

## Never touch
- `.nojekyll`, the repo name, or the Pages settings (the URL would break), except as part of the move in TRANSFER.md.
- The `USERS` demo accounts: do not replace them with real accounts or real passwords in this public repo. Real auth goes through the backend (see roadmap).
- Anything that sends email/text/orders to real people while testing. Leave the auto-send endpoint blank when testing.
- Do not rewrite git history or force-push.

## Roadmap: ordering first, inventory second
1. **Ordering (now, launch first, target around Jan 1):** store managers place weekly orders; warehouse sees/prints/picks them; corporate sees history and insights. Remaining work: real sign-in (email or phone codes, replacing demo USERS), a real backend/database so orders are shared across devices instead of per-browser, auto-send of orders to the warehouse, real item catalog and store list from Alan and Jess.
2. **Inventory (second):** warehouse stock counts, stock alerts, reorder points, receiving, tie-in to order picking. Prototype stock alerts were switched off; design with Alan and Jess before building.
Ask Alan/Jess (via Brad) for the real catalog, store list, and ordering cutoffs before building either phase.
