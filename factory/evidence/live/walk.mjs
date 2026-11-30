// live-1 walk of the PUBLISHED site, as the owner would. Usage:
//   node walk.mjs <width> <outdir> <ideas.json>
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire('/mnt/data/ideas 100/factory/tools/package.json');
const { chromium } = require('playwright-core');

const BASE = 'https://hamawebdev.github.io/memoire-100-idees/';
const [width, out, dataPath] = [Number(process.argv[2]), process.argv[3], process.argv[4]];
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
fs.mkdirSync(out, { recursive: true });
const phone = width <= 500;
const R = { width, problems: [], steps: [] };
const log = (...a) => { const s = a.join(' '); R.steps.push(s); console.log(s); };

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, locale: 'fr-FR', deviceScaleFactor: 1 });
const page = await ctx.newPage();
page.on('console', m => { if (['error', 'warning'].includes(m.type())) R.problems.push(`${page.url()} console.${m.type()}: ${m.text()}`); });
page.on('pageerror', e => R.problems.push(`${page.url()} pageerror: ${e.message}`));
page.on('requestfailed', r => R.problems.push(`requestfailed: ${r.url()} ${r.failure()?.errorText ?? ''}`));
page.on('response', r => { if (r.status() >= 400) R.problems.push(`http ${r.status()}: ${r.url()}`); });

const overflow = () => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
const shot = async (name, full = true) => { await page.screenshot({ path: `${out}/${name}.png`, fullPage: full }); };
const visible = () => page.$$eval('#liste > li.carte', els => els.filter(e => e.offsetParent !== null).map(e => Number(e.querySelector('.carte-num').textContent.replace(/\D/g, ''))));
const compte = () => page.$eval('#compte', e => e.textContent.trim());
const settle = () => page.waitForTimeout(400);
const external = async () => page.$$eval('a[href]', as => as.map(a => ({ href: a.href, text: a.textContent.trim().slice(0, 60), target: a.target })));
const allLinks = {};
const record = async () => { allLinks[page.url()] = await external(); };

// 1. Open the address
await page.goto(BASE, { waitUntil: 'load' });
R.home = { url: page.url(), title: await page.title(), overflow: await overflow(), text: await page.innerText('main') };
await shot('home'); await record();
log('home', R.home.title, 'overflow', R.home.overflow);
R.home.chiffres = await page.$$eval('.chiffre', els => els.map(e => e.innerText.replace(/\s+/g, ' ')));
R.home.entrees = await page.$$eval('.entrees li', els => els.map(e => e.innerText.replace(/\s+/g, ' ')));

// 2. Catalogue via nav click (on phone too)
await Promise.all([page.waitForNavigation(), page.click('nav >> text=Les 100 idées')]);
await settle();
R.cat = { url: page.url(), overflow: await overflow(), visible: (await visible()).length, compte: await compte(), total: await page.$$eval('#liste > li.carte', e => e.length) };
const nums = await visible();
R.cat.distinct = new Set(nums).size;
R.cat.titlesDistinct = new Set(await page.$$eval('#liste .carte-titre', e => e.map(x => x.textContent.trim().toLowerCase()))).size;
R.cat.cardsWithoutSd = await page.$$eval('#liste > li.carte', els => els.filter(e => !e.querySelector('.badge-sd')).length);
await shot('catalogue'); await record();
log('catalogue', JSON.stringify(R.cat));

const reset = async () => { await page.goto(BASE + 'idees/', { waitUntil: 'load' }); await settle(); };
const filt = async (sel, val) => {
  await page.selectOption(sel, val); await settle();
  const v = await visible();
  return { val, n: v.length, compte: await compte(), url: page.url(), nums: v };
};
// 3. Filters
R.filters = { sd: [], statut: [], tech: [] };
const optVals = async sel => page.$$eval(`${sel} option`, os => os.map(o => ({ v: o.value, t: o.textContent.trim() })).filter(o => o.v));
for (const [key, sel, field] of [['sd', '#f-sd', 'sousDomaine'], ['statut', '#f-statut', 'statut'], ['tech', '#f-tech', null]]) {
  await reset();
  for (const o of await optVals(sel)) {
    const r = await filt(sel, o.v);
    const exp = data.filter(x => field ? x[field] === o.v : (o.v === 'aucune' ? x.technologie.length === 0 : x.technologie.some(t => t.type === o.v))).map(x => x.num).sort((a, b) => a - b);
    r.label = o.t; r.expected = exp.length; r.match = JSON.stringify([...r.nums].sort((a, b) => a - b)) === JSON.stringify(exp);
    delete r.nums; R.filters[key].push(r);
    log('filter', key, o.v, o.t, '->', r.n, r.compte, 'expected', r.expected, r.match ? 'OK' : 'MISMATCH', r.url);
    if (key !== 'sd' || o.v === 'phonetique') await shot(`filtre-${key}-${o.v}`, false);
  }
  await page.selectOption(sel, '');
}
await reset();
await page.check('#f-startup'); await settle();
R.filters.startup = { nums: await visible(), compte: await compte(), url: page.url() };
log('startup', JSON.stringify(R.filters.startup));
await shot('filtre-startup');
// combination + back button
await reset();
await page.selectOption('#f-sd', 'sociolinguistique'); await settle();
await page.selectOption('#f-statut', 'nouveau'); await settle();
await page.selectOption('#f-tech', 'ia'); await settle();
R.combo = { nums: await visible(), compte: await compte(), url: page.url(), expected: data.filter(x => x.sousDomaine === 'sociolinguistique' && x.statut === 'nouveau' && x.technologie.some(t => t.type === 'ia')).map(x => x.num) };
log('combo', JSON.stringify(R.combo));
await shot('combo', false);
// open a card from filtered list then go back: does the filter survive?
if (R.combo.nums.length) {
  await Promise.all([page.waitForNavigation(), page.click(`#liste > li.carte:visible .carte-titre a >> nth=0`)]);
  const fiche = page.url();
  await page.goBack({ waitUntil: 'load' }); await settle();
  R.combo.back = { fiche, url: page.url(), nums: await visible(), sd: await page.inputValue('#f-sd'), statut: await page.inputValue('#f-statut'), tech: await page.inputValue('#f-tech') };
  log('back', JSON.stringify(R.combo.back));
}
// Tout afficher
await page.click('#f-reset'); await page.waitForLoadState('load'); await settle();
R.toutAfficher = { n: (await visible()).length, url: page.url() };
log('tout afficher', JSON.stringify(R.toutAfficher));

// 4. Search
const queries = ['darija', 'Darija', 'DARIJA', 'tamazight', 'Tamazight', 'kabyle', 'ChatGPT', 'chatgpt', 'publicité', 'publicite', 'PUBLICITE', 'Praat', 'praat',
  'Bordj Bou Arréridj', 'bordj bou arreridj', 'BBA', 'alternance codique', 'Alternance Codique', 'alternance', 'codique', 'néologie', 'neologie', 'Sétif', 'setif',
  'TikTok', 'IA', 'intelligence artificielle', 'Aissaoui', 'Mostaganem', 'zzzxqw', '   ', 'é', 'darija tamazight', "l'alternance", 'code-switching'];
R.search = [];
await reset();
for (const q of queries) {
  await page.fill('#f-q', q); await settle();
  const v = await visible();
  const r = { q, n: v.length, compte: await compte(), url: page.url(), nums: v, vide: await page.isVisible('#vide') };
  R.search.push(r);
  log('search', JSON.stringify(q), '->', r.n, r.compte, r.vide ? '(message vide)' : '');
  if (['darija', 'publicite', 'alternance codique', 'zzzxqw', 'Praat'].includes(q)) await shot(`search-${q.replace(/\W+/g, '_')}`, false);
}
// search + filter combine
await page.fill('#f-q', 'darija'); await settle();
await page.selectOption('#f-statut', 'nouveau'); await settle();
R.searchCombo = { nums: await visible(), compte: await compte(), url: page.url() };
log('search darija + nouveau', JSON.stringify(R.searchCombo));
// reload keeps state (deep link)
await page.reload({ waitUntil: 'load' }); await settle();
R.searchCombo.afterReload = { nums: (await visible()).length, q: await page.inputValue('#f-q'), statut: await page.inputValue('#f-statut') };
log('after reload', JSON.stringify(R.searchCombo.afterReload));

// Home search box
await page.goto(BASE, { waitUntil: 'load' });
await page.fill('#q', 'tamazight');
await Promise.all([page.waitForNavigation(), page.press('#q', 'Enter')]); await settle();
R.homeSearch = { url: page.url(), n: (await visible()).length, compte: await compte(), field: await page.inputValue('#f-q') };
log('home search', JSON.stringify(R.homeSearch));
await shot('home-search-tamazight', false);
await page.goto(BASE, { waitUntil: 'load' });
await Promise.all([page.waitForNavigation(), page.click('button:has-text("Chercher")')]); await settle();
R.homeEmptySearch = { url: page.url(), n: (await visible()).length };
log('home empty search', JSON.stringify(R.homeEmptySearch));

// Home entry links (statut / tech / sd) clicked
R.homeLinks = [];
await page.goto(BASE, { waitUntil: 'load' });
const hl = await page.$$eval('.entrees a, .chiffre a', as => as.map(a => ({ href: a.getAttribute('href'), text: a.innerText.replace(/\s+/g, ' ').trim(), nb: a.parentElement.querySelector('.nb')?.textContent || a.querySelector('strong')?.textContent || '' })));
for (const l of hl) {
  await page.goto(BASE, { waitUntil: 'load' });
  await Promise.all([page.waitForNavigation(), page.click(`a[href="${l.href}"] >> nth=0`)]); await settle();
  const n = page.url().includes('/idees/') && !page.url().includes('sous-domaines') ? (await visible()).length : null;
  R.homeLinks.push({ ...l, url: page.url(), n });
  log('home link', l.text, 'nb', l.nb, '->', page.url(), n);
}

// 5. Sous-domaines page from nav
await page.goto(BASE, { waitUntil: 'load' });
await Promise.all([page.waitForNavigation(), page.click('nav >> text=Sous-domaines')]); await settle();
R.sd = { url: page.url(), overflow: await overflow(), title: await page.title(), h2: await page.$$eval('main h2', e => e.map(x => x.innerText.replace(/\s+/g, ' '))) };
R.sd.ficheLinks = await page.$$eval('main a[href*="idees/"]', as => as.map(a => a.getAttribute('href')));
await shot('sous-domaines'); await record();
log('sous-domaines', JSON.stringify(R.sd.h2), 'links', R.sd.ficheLinks.length);
const sdFilterLinks = await page.$$eval('main a[href*="?sd="]', as => as.map(a => ({ href: a.getAttribute('href'), text: a.innerText.trim() })));
R.sd.filterLinks = [];
for (const l of sdFilterLinks.slice(0, 20)) {
  await page.goto(R.sd.url, { waitUntil: 'load' });
  await Promise.all([page.waitForNavigation(), page.click(`main a[href="${l.href}"] >> nth=0`)]); await settle();
  R.sd.filterLinks.push({ ...l, url: page.url(), n: (await visible()).length, sel: await page.inputValue('#f-sd') });
  log('sd link', l.text, '->', page.url(), (await visible()).length);
}

// 6. Méthode, Décisions from nav
for (const [name, label] of [['methode', 'Méthode'], ['decisions', 'Décisions']]) {
  await page.goto(BASE, { waitUntil: 'load' });
  await Promise.all([page.waitForNavigation(), page.click(`nav >> text=${label}`)]); await settle();
  R[name] = { url: page.url(), title: await page.title(), overflow: await overflow(), text: await page.innerText('main') };
  await shot(name); await record();
  log(name, R[name].url, R[name].title, 'overflow', R[name].overflow, 'chars', R[name].text.length);
}

// 7. Mistyped addresses
R.e404 = [];
for (const bad of ['idees/101/', 'idée/', 'methodes/', 'idees/0', 'sous-domaine']) {
  const resp = await page.goto(BASE + bad, { waitUntil: 'load' });
  const links = await page.$$eval('a[href]', as => as.map(a => ({ href: a.getAttribute('href'), abs: a.href, text: a.innerText.trim() })));
  const r = { bad, status: resp.status(), title: await page.title(), h1: await page.$eval('h1', e => e.innerText).catch(() => null), lang: await page.getAttribute('html', 'lang'), overflow: await overflow(), links };
  R.e404.push(r);
  log('404', bad, r.status, r.title, r.h1, 'links outside base:', links.filter(l => !l.abs.startsWith(BASE) && !l.abs.startsWith(page.url().split('#')[0])).length);
  if (bad === 'idees/101/') { await shot('404'); await record(); }
}
// click each 404 link
R.e404clicks = [];
const lks = R.e404[0].links;
for (const l of lks) {
  if (l.href.startsWith('#')) { R.e404clicks.push({ text: l.text, href: l.href, skipLink: true }); continue; }
  await page.goto(BASE + 'idees/101/', { waitUntil: 'load' });
  const resp = await Promise.all([page.waitForNavigation().catch(() => null), page.click(`a[href="${l.href}"] >> nth=0`)]).then(r => r[0]);
  R.e404clicks.push({ text: l.text, href: l.href, url: page.url(), status: resp?.status(), title: await page.title() });
  log('404 click', l.text, '->', page.url(), resp?.status());
}

// 8. All 100 fiches: content vs data, overflow, links
R.fiches = [];
const sdLabel = {};
for (const o of await (async () => { await reset(); return optVals('#f-sd'); })()) sdLabel[o.v] = o.t.replace(/\s*\(\d+\)$/, '');
for (const x of data) {
  const resp = await page.goto(`${BASE}idees/${x.num}/`, { waitUntil: 'load' });
  const f = await page.evaluate(() => {
    const dd = {}; document.querySelectorAll('article.fiche > dl.champs > dt').forEach(dt => { dd[dt.textContent.trim()] = dt.nextElementSibling?.innerText.trim(); });
    const src = document.querySelector('a.lien-source');
    return {
      h1: document.querySelector('h1')?.innerText.trim(), num: document.querySelector('.fiche-num')?.innerText,
      badges: [...document.querySelectorAll('.fiche header .badge')].map(b => b.innerText.trim()),
      problematique: document.querySelector('.problematique p:not(.etiquette)')?.innerText.trim(),
      dd, hasSource: !!document.querySelector('section.source'),
      src: src ? { href: src.getAttribute('href'), target: src.target, rel: src.rel } : null,
      srcFields: [...document.querySelectorAll('section.source dt')].map(dt => [dt.textContent.trim(), dt.nextElementSibling?.innerText.trim()]),
      angle: [...document.querySelectorAll('section.source h3')].map(h => h.innerText + ' :: ' + (h.nextElementSibling?.innerText || '')).join(''),
      prev: document.querySelector('a[rel=prev]')?.getAttribute('href'), next: document.querySelector('a[rel=next]')?.getAttribute('href'),
      startupText: [...document.querySelectorAll('main *')].filter(e => /startup/i.test(e.textContent) && e.children.length === 0).map(e => e.textContent.trim()).slice(0, 4),
    };
  });
  const issues = [];
  if (resp.status() !== 200) issues.push('status ' + resp.status());
  if (f.h1 !== x.titre) issues.push('titre differs');
  if (f.problematique !== x.question) issues.push('question differs');
  if (f.dd['Sous-domaine'] !== sdLabel[x.sousDomaine]) issues.push(`sd ${f.dd['Sous-domaine']} vs ${sdLabel[x.sousDomaine]}`);
  const lab = x.statut === 'existant' ? 'Travail existant' : 'Idée nouvelle';
  if (!f.badges.includes(lab)) issues.push('statut badge missing');
  if (f.badges.includes(x.statut === 'existant' ? 'Idée nouvelle' : 'Travail existant')) issues.push('both statut badges');
  for (const k of ['Résumé', 'Méthode', 'Corpus ou terrain', 'Faisabilité en un semestre', 'Langues en jeu']) if (!f.dd[k]) issues.push('missing ' + k);
  if (f.dd['Résumé'] && f.dd['Résumé'] !== x.resume) issues.push('resume differs');
  if (x.statut === 'existant') {
    if (!f.src) issues.push('no source link');
    else { if (f.src.href !== x.source.url) issues.push(`href ${f.src.href} != ${x.source.url}`); if (f.src.target !== '_blank') issues.push('not new tab'); }
    if (!/Angle resté ouvert/.test(f.angle) || !f.angle.includes(x.angleOuvert.slice(0, 40))) issues.push('angle missing');
    const st = Object.fromEntries(f.srcFields);
    if (st['Titre'] !== x.source.titre) issues.push('source titre differs');
    if (st['Auteur'] !== x.source.auteur) issues.push('source auteur differs');
  } else if (f.hasSource || f.src) issues.push('nouveau shows a source');
  if (!!x.startup !== f.badges.some(b => /startup/i.test(b))) issues.push(`startup badge ${f.badges.join('|')}`);
  const techTypes = x.technologie.map(t => ({ ia: 'IA', application: 'Application', 'site-web': 'Site web' })[t.type]);
  for (const t of techTypes) if (!f.badges.includes(t)) issues.push('tech badge missing ' + t);
  if (x.num > 1 && !f.prev) issues.push('no prev'); if (x.num < 100 && !f.next) issues.push('no next');
  const ov = await overflow();
  if (ov) issues.push('horizontal overflow');
  R.fiches.push({ num: x.num, issues, badges: f.badges, src: f.src });
  if (x.num === 1 || x.num === 50 || x.num === 100) await record();
  else allLinks[page.url()] = await external();
  if (issues.length) log('fiche', x.num, 'ISSUES', issues.join('; '));
}
log('fiches checked', R.fiches.length, 'with issues', R.fiches.filter(f => f.issues.length).length);

// 9. Open 18 fiches by clicking from the catalogue (spread over 1..100 + all startup), screenshot
const sample = [1, 5, 11, 20, 24, 33, 39, 45, 52, 57, 63, 68, 74, 79, 86, 93, 97, 100, 54, 55, 58, 80, 81, 88];
R.clicked = [];
for (const n of sample) {
  await reset();
  await Promise.all([page.waitForNavigation(), page.click(`#liste a[href="../idees/${n}/index.html"]`)]);
  await settle();
  R.clicked.push({ n, url: page.url(), h1: await page.$eval('h1', e => e.innerText) });
  await shot(`fiche-${String(n).padStart(3, '0')}`);
}
log('clicked fiches', R.clicked.length);
// prev / next and back-to-catalogue on fiche 50
await page.goto(BASE + 'idees/50/', { waitUntil: 'load' });
await Promise.all([page.waitForNavigation(), page.click('a[rel=next]')]);
R.nextFrom50 = page.url();
await Promise.all([page.waitForNavigation(), page.click('a[rel=prev]')]);
R.prevBack = page.url();
await Promise.all([page.waitForNavigation(), page.click('.fil a')]);
R.backToCat = { url: page.url(), n: (await visible()).length };
log('next/prev/back', R.nextFrom50, R.prevBack, JSON.stringify(R.backToCat));

// 10. Link audit: every link on every visited page
const ext = [];
const srcUrls = new Set(data.filter(x => x.source).map(x => x.source.url));
for (const [p, links] of Object.entries(allLinks)) for (const l of links) {
  if (l.href.startsWith(BASE) || l.href.startsWith('data:')) continue;
  ext.push({ page: p, ...l, isSource: srcUrls.has(l.href) });
}
R.external = ext;
R.externalNonSource = ext.filter(e => !e.isSource);
log('external links', ext.length, 'non-source', R.externalNonSource.length);
R.pagesAudited = Object.keys(allLinks).length;

fs.writeFileSync(`${out}/walk.json`, JSON.stringify(R, null, 1));
await browser.close();
