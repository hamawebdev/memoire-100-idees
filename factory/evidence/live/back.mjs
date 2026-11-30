// live-1: filter, open a fiche, browser Back: is the filtered list still there? Then Enter in the search field.
import { createRequire } from 'node:module';
const require = createRequire('/mnt/data/ideas 100/factory/tools/package.json');
const { chromium } = require('playwright-core');
const BASE = 'https://hamawebdev.github.io/memoire-100-idees/';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const width of [1280, 390]) {
  const ctx = await b.newContext({ viewport: { width, height: width < 500 ? 844 : 900 }, isMobile: width < 500, hasTouch: width < 500, locale: 'fr-FR' });
  const p = await ctx.newPage();
  const vis = () => p.$$eval('#liste > li.carte', els => els.filter(e => e.offsetParent !== null).map(e => e.querySelector('.carte-num').textContent.trim()));
  await p.goto(BASE + 'idees/index.html');
  await p.selectOption('#f-sd', 'phonetique'); await p.waitForTimeout(300);
  await p.selectOption('#f-statut', 'existant'); await p.waitForTimeout(300);
  await p.fill('#f-q', 'Praat'); await p.waitForTimeout(400);
  const before = await vis();
  await Promise.all([p.waitForNavigation(), p.click('#liste > li.carte:visible .carte-titre a >> nth=0')]);
  const fiche = p.url();
  await p.goBack({ waitUntil: 'load' }); await p.waitForTimeout(500);
  const after = await vis();
  console.log(width, 'before', before.join(','), '| opened', fiche, '| after back', p.url(), after.join(','), '| fields', await p.inputValue('#f-sd'), await p.inputValue('#f-statut'), await p.inputValue('#f-q'));
  await p.screenshot({ path: `/mnt/data/ideas 100/factory/evidence/live/back-${width}.png` });
  // Enter in catalogue search
  await p.goto(BASE + 'idees/index.html');
  await p.fill('#f-q', 'alternance codique'); await p.press('#f-q', 'Enter'); await p.waitForLoadState('load'); await p.waitForTimeout(500);
  console.log(width, 'enter', p.url(), (await vis()).length, await p.$eval('#compte', e => e.textContent));
  await ctx.close();
}
await b.close();
