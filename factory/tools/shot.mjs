#!/usr/bin/env node
// shot.mjs — open a page in headless Chrome, act on it, capture what a user sees.
//
//   node shot.mjs <url> <out.png> [options]
//     --width N            viewport width (default 1280; <= 500 gives a phone: touch, mobile)
//     --height N           viewport height (default 900, phone 844)
//     --viewport-only      screenshot only the viewport (default: full page)
//     --nojs               JavaScript disabled
//     --text out.txt       write the page's visible text (document.body.innerText)
//     --html out.html      write the final DOM
//   Actions, run in the order given, before the capture:
//     --click <selector>   click (and wait for any navigation it causes)
//     --type <sel>=<text>  fill a field
//     --press <key>        press a key (e.g. Enter) on the focused element
//     --select <sel>=<val> choose an option in a <select>
//     --goto <url>         navigate
//     --wait <ms>          pause
//
// Prints to stdout: final url, title, page size, horizontal overflow, then every
// console error/warning, page error and failed or >=400 request. Exit 1 if the page
// could not be opened or an action failed (what had been reached is still captured).
// Selectors are Playwright selectors: CSS, or text=…, or role=link[name="…"].
import { chromium } from 'playwright-core';
import fs from 'node:fs';

const argv = process.argv.slice(2);
if (argv.length < 2) { console.error('usage: node shot.mjs <url> <out.png> [options]'); process.exit(2); }
const [url, out] = argv;
let width = 1280, height = null, full = true, js = true, textOut = null, htmlOut = null;
const actions = [];
for (let i = 2; i < argv.length; i++) {
  const a = argv[i], v = argv[i + 1];
  switch (a) {
    case '--width': width = Number(v); i++; break;
    case '--height': height = Number(v); i++; break;
    case '--viewport-only': full = false; break;
    case '--nojs': js = false; break;
    case '--text': textOut = v; i++; break;
    case '--html': htmlOut = v; i++; break;
    case '--click': case '--type': case '--press': case '--select': case '--goto': case '--wait':
      actions.push([a.slice(2), v]); i++; break;
    default: console.error(`unknown option ${a}`); process.exit(2);
  }
}
const phone = width <= 500;
height ??= phone ? 844 : 900;

const problems = [];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
let code = 0;
try {
  const ctx = await browser.newContext({
    viewport: { width, height }, isMobile: phone, hasTouch: phone, javaScriptEnabled: js,
    locale: 'fr-FR', deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') problems.push(`console.${m.type()}: ${m.text()}${m.location()?.url ? ` (${m.location().url})` : ''}`); });
  page.on('pageerror', e => problems.push(`pageerror: ${e.message}`));
  page.on('requestfailed', r => problems.push(`requestfailed: ${r.url()} ${r.failure()?.errorText ?? ''}`));
  page.on('response', r => { if (r.status() >= 400) problems.push(`http ${r.status()}: ${r.url()}`); });

  try {
    await page.goto(url, { waitUntil: 'load', timeout: 30000 });
    for (const [kind, v] of actions) {
      const eq = (v ?? '').indexOf('=');
      if (kind === 'click') {
        await Promise.all([page.waitForLoadState('load'), page.click(v, { timeout: 10000 })]);
      } else if (kind === 'type') {
        await page.fill(v.slice(0, eq), v.slice(eq + 1), { timeout: 10000 });
      } else if (kind === 'select') {
        await page.selectOption(v.slice(0, eq), v.slice(eq + 1), { timeout: 10000 });
      } else if (kind === 'press') {
        await page.keyboard.press(v);
      } else if (kind === 'goto') {
        await page.goto(v, { waitUntil: 'load', timeout: 30000 });
      } else if (kind === 'wait') {
        await page.waitForTimeout(Number(v));
      }
      await page.waitForLoadState('load');
      await page.waitForTimeout(150);
    }
  } catch (e) {
    problems.push(`action failed: ${e.message.split('\n')[0]}`);
    code = 1;
  }

  await page.screenshot({ path: out, fullPage: full });
  const info = await page.evaluate(() => ({
    title: document.title,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    scrollHeight: document.documentElement.scrollHeight,
  }));
  if (textOut) fs.writeFileSync(textOut, await page.evaluate(() => document.body?.innerText ?? ''));
  if (htmlOut) fs.writeFileSync(htmlOut, await page.content());
  console.log(`url: ${page.url()}`);
  console.log(`title: ${info.title}`);
  console.log(`viewport: ${width}x${height}${phone ? ' (phone, touch)' : ''}${js ? '' : ' (no JS)'}  page: ${info.scrollWidth}x${info.scrollHeight}`);
  console.log(`horizontal overflow: ${info.scrollWidth > info.clientWidth ? `YES (${info.scrollWidth} > ${info.clientWidth})` : 'no'}`);
  console.log(`screenshot: ${out}`);
  console.log(problems.length ? `problems (${problems.length}):\n  ` + problems.join('\n  ') : 'problems: none');
} catch (e) {
  console.error(`shot: ${e.message}`);
  code = 1;
} finally {
  await browser.close();
}
process.exit(code);
