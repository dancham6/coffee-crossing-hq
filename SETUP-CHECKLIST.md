# First-run setup checklist (Daniel)

- [ ] Accept the GitHub invite to Borowski-OS/coffee-crossing-hq (or ask Brad for write access). The repo is public, so you can clone it right away; you need write access to push.
- [ ] Install Git and Node 18+ (https://nodejs.org). Optional: Codex CLI or the ChatGPT Codex app.
- [ ] `git clone https://github.com/Borowski-OS/coffee-crossing-hq.git` and open the folder in Codex. It will read AGENTS.md automatically.
- [ ] `node scripts/serve.mjs`, open http://localhost:8080, sign in with each demo login and click every tab.
- [ ] `node scripts/check.mjs` passes.
- [ ] Make a tiny test change (for example the page subtitle), run the check, push to `main`, confirm it shows on the live site, then undo it.
- [ ] Read TRANSFER.md and move the repo to your own GitHub, turn on Pages (Settings, Pages, branch main, root).
- [ ] Read ROADMAP.md. Ordering ships first, inventory second.
- [ ] Ask Brad for the real item catalog, store list, order cutoffs, and any logo files (solid black or white only).
- [ ] Never commit real passwords, keys or customer data. The repo is public.
