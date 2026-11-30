#!/usr/bin/env node
// Test de la construction GitHub Pages (préfixe /memoire-100-idees/) :
//   npm run build:pages && node tests/pages-base.test.mjs [dossier-dist]
// Sert dist/ sous le préfixe, comme GitHub Pages (une adresse inconnue reçoit le 404.html du projet),
// puis vérifie en cliquant que l'accueil, le catalogue, la recherche, les fiches et la page 404 restent sous le préfixe.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { indexRecherche, correspond } from '../src/lib/labels.mjs';
const racine = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(process.argv[2] ?? join(racine, 'dist'));
const P = '/memoire-100-idees/';
const idees = JSON.parse(readFileSync(join(racine, 'src/data/ideas.json'), 'utf8'));
const N = idees.length, nb = (q) => idees.filter((i) => correspond(indexRecherche(i), q)).length;
const srv = createServer((req, res) => {
  const chemin = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = chemin.startsWith(P) ? join(dist, chemin.slice(P.length)) : join(dist, '__absent__');
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) { res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' }); return res.end(readFileSync(join(dist, '404.html'))); }
  res.writeHead(200, { 'content-type': extname(f) === '.html' ? 'text/html; charset=utf-8' : 'application/octet-stream' }); res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const B = `http://127.0.0.1:${srv.address().port}`;
const b = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', headless: true });
const page = await b.newPage({ viewport: { width: 390, height: 844 } });
let ko = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'ÉCHEC ') + m); if (!c) ko++; };
const reqs = []; page.on('request', (r) => reqs.push(r.url()));
const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
const vis = () => page.locator('#liste > .carte:visible').count();
await page.goto(B + P);
ok((await page.title()).startsWith('Accueil'), `accueil ${page.url()}`);
await page.locator('nav').getByRole('link', { name: 'Les 100 idées' }).click(); await page.waitForLoadState();
ok(page.url().startsWith(B + P + 'idees/') && await vis() === N, `catalogue ${page.url()} (${await vis()} cartes)`);
await page.fill('#f-q', 'darija');
ok(await vis() === nb('darija') && page.url().includes(P + 'idees/') && page.url().includes('q=darija'), `recherche darija : ${await vis()}, ${page.url()}`);
await page.locator('#liste > .carte:visible a').first().click(); await page.waitForLoadState();
ok(/\/memoire-100-idees\/idees\/\d+\/index\.html$/.test(page.url()), `fiche ${page.url()} « ${(await page.locator('h1').innerText()).slice(0, 50)} »`);
await page.getByRole('link', { name: /N° \d+ →/ }).click(); await page.waitForLoadState();
ok(page.url().startsWith(B + P + 'idees/'), `suivante ${page.url()}`);
await page.goto(B + P + 'index.html'); await page.fill('#q', 'TikTok'); await page.press('#q', 'Enter'); await page.waitForLoadState();
ok(page.url().startsWith(B + P + 'idees/') && await vis() === nb('TikTok'), `recherche depuis l'accueil ${page.url()} (${await vis()})`);
for (const bad of [P + 'nexiste-pas/', P + 'idees/999/', P + 'a/b/c/d']) {
  const r = await page.goto(B + bad);
  ok(r.status() === 404 && (await page.locator('h1').innerText()).includes('introuvable'), `404 ${bad}`);
  const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.href).filter((h) => h.startsWith('http')));
  ok(hrefs.every((h) => h.startsWith(B + P)), `404 ${bad} : ${hrefs.length} liens tous sous ${P}`);
  for (const name of ['Voir le catalogue des idées', 'Sous-domaines', 'Accueil', 'Méthode', 'Décisions']) {
    await page.goto(B + bad);
    await page.getByRole('link', { name, exact: true }).first().click(); await page.waitForLoadState();
    ok(page.url().startsWith(B + P) && (await page.locator('main h1').count()) > 0 && !(await page.title()).includes('introuvable'), `404 → « ${name} » ${page.url()}`);
  }
}
// Tous les liens internes de toutes les pages restent sous le préfixe et répondent 200.
const vus = new Set(), file = [B + P]; let liens = 0, horsPrefixe = [], casses = [];
while (file.length) {
  const u = file.shift(); if (vus.has(u)) continue; vus.add(u);
  const r = await page.goto(u); if (r.status() !== 200) { casses.push(u); continue; }
  for (const h of await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.href))) {
    if (!h.startsWith(B)) continue; liens++;
    const sans = h.split(/[?#]/)[0];
    if (!sans.startsWith(B + P)) horsPrefixe.push(`${u} → ${h}`); else if (!vus.has(sans)) file.push(sans);
  }
}
ok(horsPrefixe.length === 0, `${liens} liens internes sur ${vus.size} pages : hors préfixe ${horsPrefixe.length} ${horsPrefixe.slice(0, 3).join(' ; ')}`);
ok(casses.length === 0, `pages en erreur : ${casses.length} ${casses.slice(0, 3).join(' ; ')}`);
ok(reqs.every((u) => !u.startsWith(B) || u.startsWith(B + P)), `requêtes hors préfixe : ${reqs.filter((u) => u.startsWith(B) && !u.startsWith(B + P)).length}`);
ok(errs.length === 0, `erreurs JS : ${errs.length}`);
await b.close(); srv.close();
console.log(ko ? `${ko} échec(s)` : `tout est sous le préfixe ${P}`);
process.exit(ko ? 1 : 0);
