// Teste v2.5.0: rezumat „ce vede platforma / ce rămâne local” cu marcaj fragil + dată (8 limbi),
// plic .fff.json pe notele din Arhivă (aceeași amprentă SHA-256 ca jurnalul) și lipsa cererilor de rețea.
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const FILE = 'file://' + path.resolve(here, '..', 'index.html');
let ok = 0, bad = 0;
const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ' + n); } else { bad++; console.log('  FAIL ' + n + (x ? ' :: ' + JSON.stringify(x) : '')); } };
const sha = (s) => createHash('sha256').update(s, 'utf8').digest('hex');
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({locale: 'ro-RO', acceptDownloads: true});
let net = 0; await ctx.route(/^https?:/, (r) => { net++; r.abort(); });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', (e) => errs.push(e.message));
await p.goto(FILE); await p.waitForTimeout(500);

console.log('Rezumat vizibil în 8 limbi');
const titles = new Set();
for (const l of ['ro', 'en', 'fr', 'it', 'es', 'pt', 'de', 'hu']) {
  await p.selectOption('#langSelect', l); await p.waitForTimeout(120);
  const o = await p.evaluate(() => [document.getElementById('platH2El').textContent, ...[...document.querySelectorAll('#platform p')].map((x) => x.textContent)]);
  titles.add(o[0]);
  t(l + ': rezumat vizibil, complet, cu data 2026-11-29', await p.isVisible('#platform') && o.length === 4 && o.every((x) => x.length > 15) && o[0].includes('2026-11-29') && o[3].includes('2026-11-29') && !o[3].includes('{d}'), o);
}
t('8 titluri diferite', titles.size === 8);
await p.selectOption('#langSelect', 'ro');

console.log('Plic pe notă');
await p.click('#fabAdd');
await p.fill('#f-author', 'Ana Test'); await p.fill('#f-title', 'Titlu'); await p.fill('#f-url', 'https://www.linkedin.com/posts/ana-test-activity-1-x'); await p.fill('#f-content', 'Text sintetic de test.\nAl doilea rând.');
await p.click('#saveBtn'); await p.waitForTimeout(700);
const e = await p.evaluate(() => JSON.parse(localStorage.getItem('lka_archive_v1'))[0]);
const fp = sha(JSON.stringify([e.id, e.url || '', e.author || '', e.title || '', e.content || '', (e.tags || []).join('\u001f'), e.datePosted || '', e.dateAdded || '']));
const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#cardGrid button[data-action=env]')]);
t('nume .fff.json', /\.fff\.json$/.test(dl.suggestedFilename()), dl.suggestedFilename());
const env = JSON.parse(fs.readFileSync(await dl.path(), 'utf8'));
t('plic compat valid', env.fff === 1 && env.type === 'text/plain' && env.app === 'arhiva-linkedin' && env.created === e.dateAdded && env.ts === e.dateAdded, env);
t('source.id = sha256:<amprenta jurnalului>, recalculată independent', env.source.id === 'sha256:' + fp && env.source.url === e.url, env.source);
t('payload: text, data arhivării, amprenta', env.data.includes('Al doilea rând.') && env.data.includes('SHA-256: ' + fp) && env.data.includes(e.dateAdded));
const jr = await p.evaluate(() => { const k = Object.keys(localStorage).find((x) => /arhiva-linkedin\.journal$/.test(x)); return JSON.parse(localStorage.getItem(k)); });
t('amprenta din plic = ultima amprentă din jurnal', jr[jr.length - 1].fp === fp);
const hubEnv = '/home/claude/chiuta.github.io/tools/fff-envelope.js';
if (fs.existsSync(hubEnv)) {
  const vm = await import('node:vm');
  const sb = {console, TextEncoder, TextDecoder, URL, crypto: globalThis.crypto, setTimeout, btoa, atob}; sb.window = sb; sb.self = sb; sb.globalThis = sb;
  try { vm.createContext(sb); vm.runInContext(fs.readFileSync(hubEnv, 'utf8'), sb); const n = sb.FFF.envelope.normalize(env); t('validat de FFF.envelope.normalize din hub', n.fff === 2 && n.payload === env.data); }
  catch (er) { t('validat de FFF.envelope din hub', false, String(er.message).slice(0, 120)); }
}
t('nicio cerere de rețea', net === 0, net);
t('fără pageerror', errs.length === 0, errs);
await b.close();
console.log('\n' + ok + ' ok, ' + bad + ' eșuate');
process.exit(bad ? 1 : 0);
