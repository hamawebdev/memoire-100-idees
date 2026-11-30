import { chromium } from '/mnt/data/ideas 100/factory/tools/node_modules/playwright-core/index.mjs';
const [base, outdir, list] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
for (const w of [390, 1280]) {
  const ph = w <= 500;
  const ctx = await browser.newContext({ viewport: { width: w, height: ph ? 844 : 900 }, isMobile: ph, hasTouch: ph, locale: 'fr-FR' });
  const p = await ctx.newPage();
  for (const n of list.split(',')) {
    const path = n.includes('/') ? n : `idees/${n}/index.html`;
    await p.goto(base + path, { waitUntil: 'load' });
    const ov = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    const name = n.replace(/\W+/g, '_');
    await p.screenshot({ path: `${outdir}/${name}-${w}.png`, fullPage: true });
    console.log(name, w, 'overflow', ov, 'h', await p.evaluate(() => document.documentElement.scrollHeight));
  }
  await ctx.close();
}
await browser.close();
