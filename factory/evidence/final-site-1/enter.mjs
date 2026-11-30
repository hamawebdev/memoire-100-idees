import { chromium } from '/mnt/data/ideas 100/factory/tools/node_modules/playwright-core/index.mjs';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
for (const [w, mob] of [[1280, false], [390, true]]) for (const base of ['http://127.0.0.1:33923/', 'file:///mnt/data/ideas%20100/factory/tmp/inst-fs1/dist/index.html']) {
  const p = await (await b.newContext({ viewport: { width: w, height: 844 }, isMobile: mob, hasTouch: mob, locale: 'fr-FR' })).newPage();
  await p.goto(base, { waitUntil: 'load' });
  await p.click('#q'); await p.keyboard.type('Néologie');
  await p.keyboard.press('Enter'); await p.waitForTimeout(2000);
  const a = p.url(); const c = await p.$('#compte') ? await p.textContent('#compte') : null;
  console.log(w, base.slice(0, 8), 'after Enter ->', a, c);
}
await b.close();
