import { chromium } from '/mnt/data/ideas 100/factory/tools/node_modules/playwright-core/index.mjs';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const p = await (await b.newContext({ viewport: { width: 1280, height: 900 }, locale: 'fr-FR' })).newPage();
await p.goto('https://dspace.univ-chlef.dz/handle/123456789/2093', { waitUntil: 'networkidle', timeout: 90000 }).catch(e => console.log('goto', String(e).slice(0, 100)));
await p.waitForTimeout(8000);
console.log(p.url(), '|', await p.title()); console.log((await p.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ').slice(0, 900));
await p.screenshot({ path: 'sources/src-22.png' }); await b.close();
