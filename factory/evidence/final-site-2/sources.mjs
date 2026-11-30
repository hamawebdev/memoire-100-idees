// node sources.mjs <home url> <outdir> <num,num,...>
// From the home page: Les 100 idées -> click the card of idea N -> click « Ouvrir le travail » -> read the new tab.
import { chromium } from '/mnt/data/ideas 100/factory/tools/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
const [home, outdir, list] = process.argv.slice(2);
fs.mkdirSync(outdir, { recursive: true });
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'fr-FR', ignoreHTTPSErrors: false });
const page = await ctx.newPage(); page.setDefaultTimeout(20000);
const res = [];
for (const n of list.split(',')) {
  const r = { num: n };
  try {
    await page.goto(home, { waitUntil: 'load' });
    await Promise.all([page.waitForLoadState('load'), page.click('header >> role=link[name="Les 100 idées"]')]);
    const card = page.locator(`#liste > li.carte:has(a[href$="/${n}/index.html"])`).first();
    await Promise.all([page.waitForLoadState('load'), card.locator('a').first().click()]);
    r.fiche = page.url();
    r.shown = await page.$$eval('section.source dd', ds => ds.map(d => d.textContent.trim()).slice(0, 5));
    const a = page.locator('a.lien-source');
    r.href = await a.getAttribute('href'); r.target = await a.getAttribute('target');
    const [pop] = await Promise.all([ctx.waitForEvent('page', { timeout: 15000 }), a.click()]);
    try { await pop.waitForLoadState('domcontentloaded', { timeout: 45000 }); await pop.waitForTimeout(4000); } catch (e) { r.loadErr = String(e).slice(0, 200); }
    r.popupUrl = pop.url(); r.popupTitle = await Promise.race([pop.title(), new Promise(r=>setTimeout(()=>r('(title timeout)'),10000))]).catch(() => '');
    r.body = (await Promise.race([pop.evaluate(() => document.body?.innerText || ''), new Promise(r=>setTimeout(()=>r('(body timeout)'),10000))]).catch(() => '')).replace(/\s+/g, ' ').slice(0, 2500);
    await pop.screenshot({ path: `${outdir}/src-${n}.png`, timeout: 20000 }).catch(e => r.shotErr = String(e).slice(0, 100));
    await pop.close().catch(()=>{});
  } catch (e) { r.err = String(e).slice(0, 300); }
  res.push(r); fs.writeFileSync(`${outdir}/sources.json`, JSON.stringify(res, null, 1)); console.log(n, r.err || r.loadErr || '', r.popupTitle);
}
fs.writeFileSync(`${outdir}/sources.json`, JSON.stringify(res, null, 1));
await browser.close();
