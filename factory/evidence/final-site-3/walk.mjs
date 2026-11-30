// final-site-1 walk: node walk.mjs <home url> <width> <out.json>
// Starts at the home page, clicks into the catalogue, reads every card, follows every card
// to its fiche, then exercises every filter and a list of searches through the form.
import { chromium } from '/mnt/data/ideas 100/factory/tools/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';

const [home, widthS, out] = process.argv.slice(2);
const width = Number(widthS); const phone = width <= 500;
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, locale: 'fr-FR' });
const page = await ctx.newPage();
const problems = [];
page.on('pageerror', e => problems.push('pageerror ' + e.message));
page.on('console', m => { if (m.type() === 'error') problems.push('console ' + m.text()); });
page.on('response', r => { if (r.status() >= 400) problems.push('http ' + r.status() + ' ' + r.url()); });
const R = { home, width, problems };

await page.goto(home, { waitUntil: 'load' });
await Promise.all([page.waitForLoadState('load'), page.click('header >> role=link[name="Les 100 idées"]')]);
R.catalogueUrl = page.url();
const cards = async () => page.$$eval('#liste > li.carte', ls => ls.filter(l => !l.hidden && getComputedStyle(l).display !== 'none').map(l => ({
  num: (l.querySelector('.num, [class*=num]')?.textContent || l.textContent.match(/N°\s*\d+/)?.[0] || '').replace(/\D/g, ''),
  titre: (l.querySelector('h2,h3')?.textContent || '').trim(),
  href: l.querySelector('a')?.getAttribute('href'),
  badges: [...l.querySelectorAll('.badge, [class*=badge]')].map(b => b.textContent.trim()),
})));
const compte = async () => (await page.textContent('#compte')).replace(/\s+/g, ' ').trim();
R.cards = await cards();
R.compteAll = await compte();

// open every fiche by clicking its card link, read it, come back
R.fiches = [];
for (let i = 0; i < R.cards.length; i++) {
  const c = R.cards[i];
  await Promise.all([page.waitForLoadState('load'), page.click(`#liste > li.carte >> nth=${i} >> a >> nth=0`)]);
  const f = await page.evaluate(() => {
    const dts = [...document.querySelectorAll('article dl.champs > dt')];
    const fields = {}; for (const dt of dts) fields[dt.textContent.trim()] = dt.nextElementSibling?.textContent.trim();
    const src = document.querySelector('a.lien-source');
    return {
      url: location.href, title: document.title, h1: document.querySelector('h1')?.textContent.trim(),
      numtxt: document.querySelector('.fiche-num')?.textContent.trim(),
      badges: [...document.querySelectorAll('article header .badge')].map(b => b.textContent.trim()),
      fields, techs: [...document.querySelectorAll('ul.techs > li strong')].map(s => s.textContent.trim()),
      source: src ? { href: src.getAttribute('href'), target: src.getAttribute('target'), text: src.textContent.trim() } : null,
      hasAngle: !!document.querySelector('section.source h3') && /Angle/.test(document.querySelector('section.source').textContent),
      text: document.querySelector('main').innerText,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      prev: document.querySelector('a[rel=prev]')?.getAttribute('href') || null, next: document.querySelector('a[rel=next]')?.getAttribute('href') || null,
    };
  });
  R.fiches.push({ card: c.num, ...f });
  await page.goBack({ waitUntil: 'load' });
}

// filters through the form
const reset = async () => { await page.goto(R.catalogueUrl, { waitUntil: 'load' }); };
R.filters = {};
for (const [sel, name] of [['#f-sd', 'sd'], ['#f-statut', 'statut'], ['#f-tech', 'tech']]) {
  const opts = await page.$$eval(sel + ' option', os => os.map(o => [o.value, o.textContent.trim()]));
  for (const [v, label] of opts) {
    if (!v) continue;
    await reset(); await page.selectOption(sel, v); await page.waitForTimeout(250);
    R.filters[name + '=' + v] = { label, compte: await compte(), nums: (await cards()).map(c => c.num), url: page.url() };
  }
}
await reset(); await page.check('#f-startup'); await page.waitForTimeout(250);
R.filters['startup=1'] = { label: await page.textContent('label[for=f-startup]'), compte: await compte(), nums: (await cards()).map(c => c.num), url: page.url() };
// a combination
await reset(); await page.selectOption('#f-sd', 'sociolinguistique'); await page.selectOption('#f-statut', 'nouveau'); await page.selectOption('#f-tech', 'ia'); await page.waitForTimeout(250);
R.filters['combo sd=socio,statut=nouveau,tech=ia'] = { compte: await compte(), nums: (await cards()).map(c => c.num), url: page.url() };

// searches typed in the field
const queries = JSON.parse(fs.readFileSync(new URL('./queries.json', import.meta.url)));
R.search = {};
for (const q of queries) {
  await reset(); await page.fill('#f-q', q); await page.waitForTimeout(300);
  R.search[q] = { compte: await compte(), nums: (await cards()).map(c => c.num), vide: await page.isVisible('#vide') };
}
// search with Enter, then reload, then Back from a fiche
await reset(); await page.fill('#f-q', 'darija'); await page.press('#f-q', 'Enter'); await page.waitForLoadState('load'); await page.waitForTimeout(300);
R.enter = { url: page.url(), compte: await compte(), field: await page.inputValue('#f-q') };
await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(300);
R.reload = { url: page.url(), compte: await compte(), field: await page.inputValue('#f-q') };
await Promise.all([page.waitForLoadState('load'), page.click('#liste > li.carte:visible >> nth=0 >> a >> nth=0')]);
const ficheAfter = page.url();
await page.goBack({ waitUntil: 'load' }); await page.waitForTimeout(300);
R.back = { fiche: ficheAfter, url: page.url(), compte: await compte(), field: await page.inputValue('#f-q') };
// home search box
await page.goto(home, { waitUntil: 'load' });
await page.fill('input[type=search]', 'Praat');
await Promise.all([page.waitForLoadState('load'), page.click('button:has-text("Chercher")')]); await page.waitForTimeout(300);
R.homeSearch = { url: page.url(), compte: await compte(), field: await page.inputValue('#f-q') };
// home entry links
R.homeLinks = {};
await page.goto(home, { waitUntil: 'load' });
const n = await page.$$eval('main a', as => as.length);
for (let i = 0; i < n; i++) {
  await page.goto(home, { waitUntil: 'load' });
  const t = (await page.locator('main a').nth(i).innerText()).replace(/\s+/g, ' ').trim();
  await Promise.all([page.waitForLoadState('load'), page.locator('main a').nth(i).click()]); await page.waitForTimeout(250);
  R.homeLinks[i + ' ' + t] = { url: page.url(), compte: (await page.$('#compte')) ? await compte() : null, title: await page.title() };
}
fs.writeFileSync(out, JSON.stringify(R, null, 1));
await browser.close();
console.log('done', R.cards.length, 'cards', R.fiches.length, 'fiches', problems.length, 'problems');
