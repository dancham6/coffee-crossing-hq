// Checks to run before every push: node scripts/check.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const r = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let bad = 0;
const ok = (c, m) => { console.log(`${c ? 'PASS' : 'FAIL'}  ${m}`); if (!c) bad++; };

for (const f of ['index.html', 'sw.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', '.nojekyll', 'AGENTS.md', 'README.md', 'TRANSFER.md'])
  ok(fs.existsSync(path.join(root, f)), `${f} exists`);

let man; try { man = JSON.parse(r('manifest.webmanifest')); } catch { man = null; }
ok(!!man, 'manifest is valid JSON');
if (man) ok(man.icons.every((i) => fs.existsSync(path.join(root, i.src))), 'manifest icons exist');

const html = r('index.html');
ok(/<title>/.test(html) && /id="view"/.test(html), 'index.html has title and #view');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
ok(scripts.length > 0, 'inline app script found');
let parses = true;
for (const s of scripts) { try { new vm.Script(s); } catch (e) { parses = false; console.log('   ' + e.message); } }
ok(parses, 'app script parses (no syntax errors)');

const sw = r('sw.js');
const list = (sw.match(/FILES=\[([^\]]*)\]/) || [, ''])[1].match(/"([^"]+)"/g) || [];
ok(list.every((q) => { const f = q.replace(/"/g, ''); return f === './' || fs.existsSync(path.join(root, f)); }), 'service-worker file list resolves');

const stripped = html.replace(/base64,[A-Za-z0-9+/=]{200,}/g, 'base64,X');
const secretRe = /(ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{30,}|xox[bp]-[A-Za-z0-9-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY)/;
ok(!secretRe.test(stripped), 'no API keys or tokens in index.html');
for (const f of ['sw.js', 'manifest.webmanifest', 'AGENTS.md', 'README.md', 'SETUP-CHECKLIST.md'])
  ok(!secretRe.test(r(f)), `no secrets in ${f}`);
const demoOnly = [...stripped.matchAll(/pw:"([^"]+)"/g)].every((m) => ['store123', 'pick123', 'brew123'].includes(m[1]));
ok(demoOnly, 'only the three demo passwords appear');

ok(!/IBM Plex/.test(html) && /font-family:'Montserrat'/.test(html), 'Montserrat is the only font');
console.log(bad ? `\n${bad} check(s) FAILED` : '\nAll checks passed');
process.exit(bad ? 1 : 0);
