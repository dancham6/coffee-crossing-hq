# Coffee Crossing HQ

Ordering, warehouse and reporting app for Coffee Crossing. One file (`index.html`), no build step, installable as a phone app (PWA).

Live: https://borowski-os.github.io/coffee-crossing-hq/

## Run it
```
git clone https://github.com/Borowski-OS/coffee-crossing-hq.git
cd coffee-crossing-hq
node scripts/serve.mjs        # then open http://localhost:8080
node scripts/check.mjs        # run the checks
```
(No Node? `python3 -m http.server 8080` works too.)

## Demo logins
manager@coffeecrossing.demo / store123 (store), warehouse@coffeecrossing.demo / pick123 (warehouse), corporate@coffeecrossing.demo / brew123 (corporate). Fake, demo only.

## Publish
`git push origin main`: GitHub Pages serves the `main` branch root. Live in about a minute.

Agents and developers: read [AGENTS.md](AGENTS.md). First time here: [SETUP-CHECKLIST.md](SETUP-CHECKLIST.md). Plan: [ROADMAP.md](ROADMAP.md).
