# TRANSFER.md: move Coffee Crossing HQ to Daniel's own accounts

Goal: Daniel owns the repo, the hosting and his own Codex agent, and never needs Atlas or Brad again.

## 1. What the system actually is (the full dependency list)
The whole app is ONE static file set in this repo. There is no server, database, Apps Script, Cloudflare worker, KV/D1 or scheduled job behind it.

| Piece | Where it lives today | Needed to run it? | What Daniel does |
|---|---|---|---|
| App code (`index.html`, `sw.js`, manifest, icons) | This repo, GitHub account **Borowski-OS** (Brad's) | Yes | Move the repo to his own GitHub (step 2) |
| Hosting | GitHub Pages, branch `main`, root folder | Yes | Turn on Pages in his own repo (step 3) |
| Data (orders, audits, ideas, notes, role, store) | The browser's localStorage, key prefix `cc7_` (keys: db, cart, audits, ideas, meet, nt, mgrmsg, djx, role, store, view) | n/a | Nothing to migrate: it is per device and demo data. Real shared data needs a backend (see ROADMAP.md) |
| Sign-in | Fake demo accounts in the `USERS` list inside `index.html` | n/a | Replace when real auth is built |
| Order email address | `WAREHOUSE_EMAIL` = warehouse@coffeecrossing.com in `index.html` (about line 346): with no auto-send endpoint, orders and reorder alerts are emailed there through the user's mail app | Yes | Confirm the address is right and monitored |
| Order auto-send | Optional webhook URL typed in the app's Settings panel (EmailJS, Formspree or Zapier). Empty today (the placeholder `formspree.io/f/xxxxxxx` is just an example) | Optional | Create his own free endpoint if wanted and paste it in Settings |
| Staffing projection | Runs fully in the browser on Square transactions CSV exports the user uploads, and produces an hourly staffing workbook (.xlsx) | Yes, but no account link | Nothing: uses Square exports from Coffee Crossing's own Square account |
| Public marketing site | www.coffeecrossing.com on Squarespace (owned by Coffee Crossing, not Brad) | No | Leave as is. The HQ tool is a separate app; a custom domain is optional (step 4) |
| Email-in changes ("email Atlas") | Brad's Atlas server watches Brad's Gmail every 5 min for mail from danielc@, alanb@, jessf@coffeecrossing.com, has an AI agent edit `index.html`, publishes it with a token for the Borowski-OS account, then replies to the sender (Brad copied, and pinged on his phone each time). The watcher switches itself off after 30 days: it is set to stop on 2026-12-18 unless Brad renews it, so Alan and Jess emailing Atlas will stop working then regardless | **No. This is the only thing that depends on Atlas, Claude, Brad's server and Brad's accounts** | Replaced by Daniel's own Codex agent working in this repo (step 5). Alan and Jess then ask Daniel (or Daniel's agent) for changes instead of emailing Atlas |
| Secrets | None in this repo. Off-repo, on Brad's Atlas server only: a GitHub token for Borowski-OS (`GITHUB_TOKEN_BOROWSKI`), Brad's Gmail sign-in, Claude plan sign-in | No | None of these transfer. Daniel signs into his own GitHub and Codex. Nothing to copy |

Also removed as a dependency: the page used to embed IBM Plex Sans; it now embeds Montserrat (brand rule) so it needs no outside font host.

## 2. Move the repo to Daniel's GitHub
Pick one (Brad does the first click, Daniel the rest):
- **Transfer (best, keeps history):** Brad: GitHub, Borowski-OS/coffee-crossing-hq, Settings, Danger Zone, "Transfer ownership", type Daniel's GitHub username or his org. Daniel accepts the email/notification. The old URL redirects.
- **Fork or copy (no Brad needed after this):** Daniel runs
  ```
  git clone https://github.com/Borowski-OS/coffee-crossing-hq.git
  cd coffee-crossing-hq
  # on github.com create an EMPTY repo (e.g. daniel-org/coffee-crossing-hq), then:
  git remote set-url origin https://github.com/<daniel-or-org>/coffee-crossing-hq.git
  git push -u origin main
  ```
  or use the Drive zip (same files, without git history; Brad shares the link).

After the move, replace `borowski-os.github.io/coffee-crossing-hq` with the new Pages URL in README.md and AGENTS.md, and keep the repo name stable from then on.

## 3. Turn on GitHub Pages
In the new repo: Settings, Pages, Source "Deploy from a branch", branch `main`, folder `/ (root)`, Save. The site appears at `https://<owner>.github.io/coffee-crossing-hq/` in about a minute. Keep the `.nojekyll` file. Note: Pages on a PRIVATE repo needs a paid GitHub plan; a public repo is free (there are no secrets in it, only fake demo logins).

## 4. Optional custom domain (e.g. hq.coffeecrossing.com)
The main domain is on Squarespace. Whoever manages Coffee Crossing's domain (Alan, Jess or Daniel) adds one DNS record in Squarespace, Domains, DNS settings: type CNAME, host `hq`, value `<owner>.github.io`. Then in the repo's Settings, Pages, Custom domain: `hq.coffeecrossing.com`, tick "Enforce HTTPS" once it turns green. Do not touch the existing records for the public site. If you do not need a custom domain, skip this step.
Cloudflare is NOT required. Only add it later if a backend (shared orders) is built.

## 5. Give Daniel's Codex the instructions
1. Install Codex (CLI: `npm i -g @openai/codex`, or the Codex app) and sign in with Daniel's own ChatGPT account.
2. Open the cloned repo folder in Codex. It reads `AGENTS.md` at the root automatically; that file holds the brand rules, structure, how to test (`node scripts/check.mjs`) and deploy (`git push origin main`).
3. Ask it for changes in plain words ("add a Print button to the warehouse view"). Have it run the check, test in the browser via `node scripts/serve.mjs`, push, and confirm the live page.
4. Optional automation replacing the Atlas email watcher: have Alan and Jess send requests to Daniel; he pastes them to Codex. A true email-triggered agent would need his own mail integration (Zapier/Make or a small script), which is optional and not required to run the app.

## 6. Accounts Daniel must create, and rough monthly cost (check current prices)
| Account | Needed? | Cost |
|---|---|---|
| GitHub (personal or org) | Required (repo and Pages) | Free; public repo Pages is free |
| ChatGPT with Codex access (Plus or higher) | Required for his Codex agent | About $20 per month on Plus; Business/Pro cost more |
| Git + Node 18+ on his computer | Required | Free |
| Square account access (Coffee Crossing's existing one) | Only to export transactions for the staffing tool | Existing account |
| DNS access for coffeecrossing.com (Squarespace) | Only for a custom domain | Existing account |
| Formspree / EmailJS / Zapier | Only if order auto-send is wanted | Free tiers exist |
| Cloudflare | Not needed now | Free if a backend is added later |
Total required: about $20 per month (his ChatGPT plan) plus $0 hosting.

## 7. What only Brad can hand over
- Start the repo transfer (or add Daniel as a collaborator) and give Daniel's GitHub username to the process.
- Send Alan's and Jess's real catalog, store list and ordering cutoffs, and any logo files (solid black or white), since those are not in the repo.
- Tell Alan, Jess and Daniel that emailing Atlas stops working once the watcher is switched off (Brad's decision; until then it keeps publishing to the Borowski-OS copy only).
- If the live site should move addresses, Brad leaves a redirect or note at the old Borowski-OS URL.

## 8. How the old Atlas agent behaved (so Codex can match it)
Rules it followed: edit `index.html` with small exact edits (the file is large because the font is embedded on one long line, never print the whole file); keep brand colors; prove the change in a headless browser (no page errors, feature visible); publish; poll the live URL until the new code shows (30 to 90 seconds); never touch anything else; if a request is ambiguous or risky, change nothing and ask one question. Replies to the sender were short, plain, and linked the live page with a hard-refresh tip (Cmd+Shift+R or Ctrl+F5).
