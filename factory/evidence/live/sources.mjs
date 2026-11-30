// live-1: click the « Ouvrir le travail » link on every existing-work fiche of the PUBLISHED site
// and look at what opens in the new tab.  node sources.mjs <outdir> <ideas.json> [width]
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire('/mnt/data/ideas 100/factory/tools/package.json');
const { chromium } = require('playwright-core');
const BASE = 'https://hamawebdev.github.io/memoire-100-idees/';
const [out, dataPath, w] = process.argv.slice(2);
const width = Number(w || 1280), phone = width <= 500;
const only = process.env.ONLY ? process.env.ONLY.split(',').map(Number) : null; // re-run a subset after a network drop
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8')).filter(x => x.statut === 'existant' && (!only || only.includes(x.num)));
fs.mkdirSync(out, { recursive: true });
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const results = [];
for (const x of data) {
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, locale: 'fr-FR', ignoreHTTPSErrors: false });
  const page = await ctx.newPage();
  const r = { num: x.num, url: x.source.url, titre: x.source.titre, auteur: x.source.auteur };
  try {
    await page.goto(`${BASE}idees/${x.num}/`, { waitUntil: 'load', timeout: 30000 });
    r.href = await page.getAttribute('a.lien-source', 'href');
    const [pop] = await Promise.all([ctx.waitForEvent('page', { timeout: 15000 }), page.click('a.lien-source')]);
    let mainStatus = null;
    pop.on('response', resp => { if (resp.request().isNavigationRequest() && resp.request().frame() === pop.mainFrame()) mainStatus = resp.status(); });
    await pop.waitForLoadState('domcontentloaded', { timeout: 45000 }).catch(e => { r.loadErr = e.message.split('\n')[0]; });
    // SPA (DSpace 7) pages render late: wait until title words show or 25 s pass
    const tw = norm(x.source.titre).split(' ').filter(s => s.length > 3).slice(0, 6);
    const surname = norm(x.source.auteur).split(' ').filter(s => s.length > 2);
    let txt = '';
    for (let i = 0; i < 25; i++) {
      txt = norm(await pop.evaluate(() => document.body ? document.body.innerText : '').catch(() => ''));
      if (tw.filter(t => txt.includes(t)).length >= Math.min(4, tw.length)) break;
      await pop.waitForTimeout(1000);
    }
    r.final = pop.url(); r.status = mainStatus; r.pageTitle = await pop.title().catch(() => '');
    r.titleWords = `${tw.filter(t => txt.includes(t)).length}/${tw.length}`;
    r.authorFound = surname.some(s => txt.includes(s));
    r.snippet = txt.slice(0, 300);
    r.blocked = /just a moment|captcha|access denied|anubis|verify you are human|making sure you re not a bot|forbidden|request rejected/.test(txt + ' ' + norm(r.pageTitle));
    await pop.screenshot({ path: `${out}/src-${String(x.num).padStart(3, '0')}.png` }).catch(() => {});
  } catch (e) { r.error = e.message.split('\n')[0]; }
  r.opensWork = !r.error && !r.blocked && r.titleWords && Number(r.titleWords.split('/')[0]) >= Math.min(4, Number(r.titleWords.split('/')[1])) && r.authorFound;
  results.push(r);
  console.log(x.num, r.status, r.opensWork ? 'OPENS-WORK' : (r.blocked ? 'BLOCKED' : 'CHECK'), r.titleWords, 'author', r.authorFound, r.final, '|', (r.pageTitle || '').slice(0, 70), r.error || r.loadErr || '');
  await ctx.close();
}
fs.writeFileSync(`${out}/sources.json`, JSON.stringify(results, null, 1));
await browser.close();
