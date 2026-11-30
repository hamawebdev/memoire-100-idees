#!/usr/bin/env node
// Test du site construit : pages attendues, liens internes, filtres et recherche,
// par un serveur HTTP local ET en ouvrant les fichiers depuis le disque (file://).
//   npm run build && npm test            (ou : node tests/site.test.mjs [dossier-dist])
// Les nombres attendus sont calculés à partir de src/data/ideas.json : le test vaut pour la graine comme pour les 100 idées.
import { readFileSync, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, resolve, dirname, extname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { normaliser, mots, SOUS_DOMAINES, indexRecherche, correspond } from '../src/lib/labels.mjs';

const racine = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(process.argv[2] ?? join(racine, 'dist'));
const idees = JSON.parse(readFileSync(join(racine, 'src/data/ideas.json'), 'utf8'));
const N = idees.length;
// Tout le texte rédigé qu'un lecteur voit sur une fiche (sans les libellés).
const texteVisible = (i) => [i.titre, i.question, i.resume, i.methode, i.corpus, i.faisabilite, i.angleOuvert,
  ...i.technologie.map((t) => t.detail), typeof i.startup === 'string' ? i.startup : null,
  ...i.motsCles, i.source?.titre, i.source?.auteur, i.source?.institution, i.source?.pays].filter(Boolean).join(' ');

let echecs = 0, ok = 0;
const verifier = (cond, msg) => { if (cond) ok++; else { echecs++; console.error('ÉCHEC : ' + msg); } };

// ---------- 1. Fichiers construits ----------
const pages = ['index.html', 'idees/index.html', 'sous-domaines/index.html', 'methode/index.html', 'decisions/index.html',
  ...idees.map((i) => `idees/${i.num}/index.html`)];
for (const pg of pages) verifier(existsSync(join(dist, pg)), `page manquante : ${pg}`);

for (const pg of pages.filter((pg) => existsSync(join(dist, pg)))) {
  const html = readFileSync(join(dist, pg), 'utf8');
  verifier(!/<script[^>]*type="module"/.test(html), `${pg} : script module (interdit pour file://)`);
  verifier(!/<link[^>]*rel="stylesheet"/.test(html), `${pg} : feuille de style externe (doit être intégrée)`);
  verifier(/<html lang="fr">/.test(html), `${pg} : lang="fr" absent`);
  for (const [, href] of html.matchAll(/href="([^"]*)"/g)) {
    if (/^(https?:|mailto:|data:|#)/.test(href)) continue;
    verifier(!href.startsWith('/'), `${pg} : lien absolu ${href} (casse file://)`);
    const cible = resolve(dirname(join(dist, pg)), href.split(/[?#]/)[0]);
    verifier(existsSync(cible) && statSync(cible).isFile(), `${pg} : lien interne cassé ${href}`);
  }
}

// ---------- 2. Navigateur, en HTTP puis en file:// ----------
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
const serveur = createServer((req, res) => {
  let f = join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(dist) || !existsSync(f)) {
    // Comme `astro preview` : une adresse inconnue reçoit 404.html, s'il existe.
    const p404 = join(dist, '404.html');
    res.writeHead(404, { 'content-type': types['.html'] });
    return res.end(existsSync(p404) ? readFileSync(p404) : '404');
  }
  res.writeHead(200, { 'content-type': types[extname(f)] ?? 'application/octet-stream' });
  res.end(readFileSync(f));
});
await new Promise((r) => serveur.listen(0, '127.0.0.1', r));
const httpBase = `http://127.0.0.1:${serveur.address().port}/`;
const fileBase = pathToFileURL(dist + '/').href;

const navigateur = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', headless: true });

const attendu = {
  sd: (sd) => idees.filter((i) => i.sousDomaine === sd).length,
  statut: (s) => idees.filter((i) => i.statut === s).length,
  tech: (t) => idees.filter((i) => (t === 'aucune' ? i.technologie.length === 0 : i.technologie.some((x) => x.type === t))).length,
  startup: () => idees.filter((i) => i.startup).length,
};

async function essai(nom, base) {
  const ctx = await navigateur.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'fr-FR' });
  const page = await ctx.newPage();
  const erreurs = [];
  page.on('pageerror', (e) => erreurs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
  const visibles = () => page.locator('#liste > .carte:visible').count();
  const debordement = () => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  const t = (msg) => `[${nom}] ${msg}`;

  // Parcours depuis l'accueil, en cliquant.
  await page.goto(base + 'index.html');
  verifier(!(await debordement()), t('accueil : défilement horizontal à 390 px'));
  for (const lienNav of ['Accueil', 'Les 100 idées', 'Sous-domaines', 'Méthode', 'Décisions'])
    verifier(await page.locator('nav[aria-label="Navigation principale"]').getByRole('link', { name: lienNav }).count() === 1, t(`menu : « ${lienNav} » absent`));
  await page.locator('nav').getByRole('link', { name: 'Les 100 idées' }).click();
  await page.waitForLoadState();
  verifier(page.url().endsWith('idees/index.html'), t(`le menu mène à ${page.url()}`));
  verifier(await visibles() === N, t(`catalogue : ${await visibles()} cartes visibles au lieu de ${N}`));
  verifier((await page.locator('#compte').innerText()).startsWith(`${N} idée(s)`), t('compteur initial'));
  verifier(!(await debordement()), t('catalogue : défilement horizontal à 390 px'));
  const sdBadges = await page.locator('#liste > .carte .badge-sd').count();
  verifier(sdBadges === N, t(`chaque carte doit montrer son sous-domaine (${sdBadges}/${N})`));

  // Filtres un par un.
  for (const sd of Object.keys(SOUS_DOMAINES)) {
    await page.selectOption('#f-sd', sd);
    verifier(await visibles() === attendu.sd(sd), t(`filtre sous-domaine ${sd}`));
  }
  await page.selectOption('#f-sd', '');
  for (const s of ['existant', 'nouveau']) {
    await page.selectOption('#f-statut', s);
    verifier(await visibles() === attendu.statut(s), t(`filtre statut ${s}`));
  }
  verifier(page.url().includes('statut=nouveau'), t(`l'adresse ne reflète pas le filtre (${page.url()})`));
  await page.selectOption('#f-statut', '');
  for (const tech of ['ia', 'application', 'site-web', 'aucune']) {
    await page.selectOption('#f-tech', tech);
    verifier(await visibles() === attendu.tech(tech), t(`filtre technologie ${tech}`));
  }
  await page.selectOption('#f-tech', '');
  await page.check('#f-startup');
  verifier(await visibles() === attendu.startup(), t('filtre startup'));
  await page.uncheck('#f-startup');

  // Filtres combinés.
  await page.selectOption('#f-statut', 'existant');
  await page.selectOption('#f-tech', 'ia');
  const combi = idees.filter((i) => i.statut === 'existant' && i.technologie.some((x) => x.type === 'ia')).length;
  verifier(await visibles() === combi, t('filtres combinés statut + technologie'));
  await page.click('#f-reset');
  verifier(await visibles() === N, t('« Tout afficher » ne remet pas tout'));

  // Recherche insensible aux accents et à la casse : un mot accentué du premier titre, tapé sans accents en majuscules.
  const mot = idees.flatMap((i) => i.titre.split(/[^\p{L}]+/u)).find((m) => m.length > 5 && m !== normaliser(m)) ?? idees[0].motsCles[0];
  const saisie = normaliser(mot).toUpperCase();
  const attenduRech = idees.filter((i) => correspond(indexRecherche(i), mot)).length;
  await page.fill('#f-q', saisie);
  verifier(await visibles() === attenduRech && attenduRech > 0, t(`recherche « ${saisie} » (pour « ${mot} ») : ${await visibles()} au lieu de ${attenduRech}`));
  // Sigles et mots courts : mot entier, pas un morceau d'un autre mot (« ia » dans « étudiants », « app » dans « apprenants »).
  const motEntier = (i, re) => re.test(` ${normaliser(texteVisible(i)).replace(/[^a-z0-9]+/g, ' ')} `);
    const attenduIA = idees.filter((i) => i.technologie.some((x) => x.type === 'ia') || motEntier(i, / (ia|intelligence artificielle) /)).length;
  for (const q of ['IA', 'ia', 'l’IA', 'intelligence artificielle']) {
    await page.fill('#f-q', q);
    verifier(await visibles() === attenduIA, t(`recherche « ${q} » : ${await visibles()} au lieu de ${attenduIA} (idées IA)`));
  }
  const attenduApp = idees.filter((i) => motEntier(i, / apps? /)).length;
  await page.fill('#f-q', 'app');
  verifier(await visibles() === attenduApp, t(`recherche « app » : ${await visibles()} au lieu de ${attenduApp} (mot entier seulement)`));
  for (const [q, f] of [['application', (i) => i.technologie.some((x) => x.type === 'application')], ['site web', (i) => i.technologie.some((x) => x.type === 'site-web')]]) {
    await page.fill('#f-q', q);
    const tags = await page.locator('#liste > .carte:visible').evaluateAll((cs) => cs.map((c) => c.dataset.tech));
    verifier(tags.length >= idees.filter(f).length, t(`recherche « ${q} » : chaque idée étiquetée doit être trouvée`));
  }
  for (const [sd, libelle] of Object.entries(SOUS_DOMAINES)) {
    await page.fill('#f-q', libelle);
    const sds = await page.locator('#liste > .carte:visible').evaluateAll((cs) => cs.map((c) => c.dataset.sd));
    verifier(sds.filter((x) => x === sd).length === attendu.sd(sd), t(`recherche du sous-domaine « ${libelle} » : ses idées doivent être trouvées`));
  }
  // Mot de 4 lettres ou plus : trouvé aussi à l'intérieur d'un mot (« linguistique » dans « sociolinguistique »).
  for (const [q, dedans] of [['linguistique', 'sociolinguistique'], ['discours', 'metadiscours'], ['logie', 'neologie']]) {
    const att = idees.filter((i) => indexRecherche(i).includes(normaliser(q))).length;
    const avecDedans = idees.filter((i) => indexRecherche(i).includes(dedans)).length;
    await page.fill('#f-q', q);
    verifier(await visibles() === att, t(`recherche « ${q} » : ${await visibles()} au lieu de ${att}`));
    verifier(await visibles() >= avecDedans, t(`recherche « ${q} » : les idées contenant « ${dedans} » doivent être trouvées`));
  }
  // Ligatures : « œ » vaut « oe », « æ » vaut « ae », dans la requête comme dans le texte.
  verifier(mots('Œuvre cœur Æ').join(' ') === 'oeuvre coeur ae', t('mots() : ligatures œ/æ non développées'));
  await page.fill('#f-q', 'œ');
  const avecOe = idees.filter((i) => indexRecherche(i).includes(' oe ') || indexRecherche(i).includes(' oes ')).length;
  verifier(await visibles() === avecOe, t(`recherche « œ » seul : ${await visibles()} au lieu de ${avecOe} (la requête ne doit pas devenir vide)`));
  for (const [a, b] of [['oeuvre', 'œuvre'], ['coeur', 'cœur'], ['OEUVRE', 'ŒUVRE']]) {
    await page.fill('#f-q', a); const na = await visibles();
    await page.fill('#f-q', b); const nb = await visibles();
    const att = idees.filter((i) => correspond(indexRecherche(i), b)).length;
    verifier(na === nb && nb === att, t(`recherche « ${a} » (${na}) et « ${b} » (${nb}) doivent donner ${att}`));
  }
  // « startup » trouve les idées marquées Projet startup.
  await page.fill('#f-q', 'startup');
  const startupsVues = await page.locator('#liste > .carte:visible').evaluateAll((cs) => cs.filter((c) => c.dataset.startup === '1').length);
  verifier(startupsVues === attendu.startup(), t(`recherche « startup » : ${startupsVues} projets startup trouvés sur ${attendu.startup()}`));
  // Langues : le libellé de langue de la fiche est cherchable (« Arabe algérien », « darija », « Tamazight »…),
  // mais pas ses exemples entre parenthèses : « chaoui », « kabyle », « mozabite » ne trouvent que les idées dont un texte visible les nomme (angle et faisabilité compris).
  for (const q of ['chaoui', 'kabyle', 'mozabite']) {
    const nomment = idees.filter((i) => normaliser(texteVisible(i)).includes(q)).map((i) => i.num);
    await page.fill('#f-q', q);
    const vus = await page.locator('#liste > .carte:visible .carte-num').evaluateAll((ns) => ns.map((n) => Number(n.textContent.replace(/\D+/g, ''))));
    verifier(vus.length === nomment.length && nomment.every((n) => vus.includes(n)), t(`recherche « ${q} » : n° ${vus.join(', ')} au lieu des idées qui le nomment (n° ${nomment.join(', ')})`));
  }
  const numsVus = () => page.locator('#liste > .carte:visible .carte-num').evaluateAll((ns) => ns.map((n) => Number(n.textContent.replace(/\D+/g, ''))));
  for (const [q, l] of [['darija', 'arabe-algerien'], ['arabe algérien', 'arabe-algerien'], ['tamazight', 'tamazight'],
    ['anglais', 'anglais'], ['arabe standard', 'arabe-standard']]) {
    const etiquetees = idees.filter((i) => i.langues.includes(l)).map((i) => i.num);
    if (etiquetees.length === 0) continue;
    await page.fill('#f-q', q);
    const vus = await numsVus();
    const manquent = etiquetees.filter((n) => !vus.includes(n));
    verifier(manquent.length === 0, t(`recherche « ${q} » : idées de langue ${l} non trouvées : n° ${manquent.join(', ')}`));
    const att = idees.filter((i) => correspond(indexRecherche(i), q)).length;
    verifier(vus.length === att, t(`recherche « ${q} » : ${vus.length} au lieu de ${att}`));
  }
  // Formes courtes et marques en deux mots.
  for (const [court, long] of [['Tik Tok', 'TikTok'], ['tik-tok', 'TikTok'], ['chat gpt', 'ChatGPT']]) {
    await page.fill('#f-q', long); const nl = await visibles();
    await page.fill('#f-q', court); const nc = await visibles();
    verifier(nc === nl, t(`recherche « ${court} » (${nc}) doit valoir « ${long} » (${nl})`));
  }
  const attPub = idees.filter((i) => motEntier(i, / (pub|pubs|publicit[a-z]*) /)).length;
  await page.fill('#f-q', 'pub');
  verifier(await visibles() === attPub, t(`recherche « pub » : ${await visibles()} au lieu de ${attPub} (publicité, publicitaire…)`));
  await page.fill('#f-q', 'zzzqqqxyz');
  verifier(await visibles() === 0 && await page.locator('#vide').isVisible(), t('recherche sans résultat : message absent'));
  await page.fill('#f-q', '');

  // Lien direct avec paramètres.
  await page.goto(base + 'idees/index.html?statut=existant&tech=ia');
  verifier(await visibles() === combi, t('lien direct ?statut=existant&tech=ia'));
  verifier(await page.inputValue('#f-statut') === 'existant', t('lien direct : le filtre n’est pas pré-rempli'));

  // Recherche depuis l'accueil.
  await page.goto(base + 'index.html');
  await page.fill('#q', saisie);
  await page.press('#q', 'Enter');
  await page.waitForLoadState();
  verifier(await visibles() === attenduRech, t('recherche lancée depuis l’accueil'));

  // Fiche complète, en cliquant sur la première carte.
  await page.goto(base + 'idees/index.html');
  await page.locator('#liste > .carte').first().getByRole('link').click();
  await page.waitForLoadState();
  const i1 = idees[0];
  verifier((await page.locator('h1').innerText()).trim() === i1.titre, t('fiche n° 1 : titre'));
  const corps = await page.locator('main').innerText();
  for (const champ of ['question', 'resume', 'methode', 'corpus', 'faisabilite'])
    verifier(corps.includes(i1[champ]), t(`fiche n° 1 : champ ${champ} absent`));
  verifier(!(await debordement()), t('fiche : défilement horizontal à 390 px'));
  const existant = idees.find((i) => i.statut === 'existant');
  if (existant) {
    await page.goto(base + `idees/${existant.num}/index.html`);
    const a = page.locator('a.lien-source');
    verifier(await a.getAttribute('href') === existant.source.url, t('lien source : adresse'));
    verifier(await a.getAttribute('target') === '_blank' && (await a.getAttribute('rel')).includes('noopener'), t('lien source : nouvel onglet'));
    verifier((await page.locator('main').innerText()).includes(existant.angleOuvert), t('angle resté ouvert absent'));
    verifier(!(await page.locator('main').innerText()).includes(existant.source.preuve) || existant.source.preuve.length < 5, t('la preuve ne doit pas s’afficher'));
  }

  // Accueil : l'indication de recherche tient dans la case à 390 px.
  await page.goto(base + 'index.html');
  verifier(await page.locator('#q').evaluate((el) => {
    const c = document.createElement('canvas').getContext('2d'); const st = getComputedStyle(el);
    c.font = `${st.fontSize} ${st.fontFamily}`;
    return c.measureText(el.placeholder).width <= el.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight);
  }), t('accueil : l’exemple de la case de recherche est coupé à 390 px'));

  // Écriture arabe dans le texte français : chaque passage est isolé (<bdi>) pour garder guillemets et virgules en place.
  const arabe = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
  for (const i of idees.filter((i) => arabe.test(JSON.stringify(i)))) {
    await page.goto(base + `idees/${i.num}/index.html`);
    const nus = await page.locator('main').evaluate((m) => {
      const w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT); const r = []; let n;
      while ((n = w.nextNode())) if (/[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/.test(n.textContent) && !n.parentElement.closest('bdi')) r.push(n.textContent.slice(0, 60));
      return r;
    });
    verifier(nus.length === 0, t(`fiche n° ${i.num} : texte arabe non isolé : ${nus.join(' | ')}`));
  }
  // Précédente / suivante : un titre coupé doit pouvoir montrer « … » (Chrome ne le dessine pas sur une ligne alignée à droite).
  const tries = [...idees].sort((a, b) => a.num - b.num);
  const avantLePlusLong = tries.slice(0, -1).reduce((a, i, k) => (tries[k + 1].titre.length > tries[a + 1].titre.length ? k : a), 0);
  await page.goto(base + `idees/${tries[avantLePlusLong].num}/index.html`);
  const alignesDroite = await page.locator('.suite a span').evaluateAll((ss) => ss.filter((x) => x.scrollHeight > x.clientHeight + 1 && /right|end/.test(getComputedStyle(x).textAlign)).length);
  verifier(alignesDroite === 0, t('précédente/suivante : titre coupé aligné à droite (pas de « … »)'));

  // Sous-domaines, méthode, décisions.
  await page.goto(base + 'sous-domaines/index.html');
  // Le séparateur « · » termine sa ligne, entouré d'espaces ; il ne commence jamais la ligne suivante.
  const espaces = await page.locator('section.groupe .detail').evaluateAll((ps) => ps.every((p) => /\S\s+·\s+\S/.test(p.textContent)));
  verifier(espaces, t('sous-domaines : espaces manquants autour de « · »'));
  const pointEnDebut = await page.locator('section.groupe .detail').evaluateAll((ps) => ps.some((p) => {
    const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode()) && !n.textContent.includes('·'));
    const k = n.textContent.indexOf('·'); const r = document.createRange();
    r.setStart(n, k); r.setEnd(n, k + 1);
    return r.getBoundingClientRect().left - p.getBoundingClientRect().left < 2;
  }));
  verifier(!pointEnDebut, t('sous-domaines : « · » seul en début de ligne'));
  verifier(await page.locator('section.groupe').count() === Object.keys(SOUS_DOMAINES).length, t('sous-domaines : 9 sections'));
  verifier(await page.locator('section.groupe ol li').count() === N, t('sous-domaines : toutes les idées listées'));
  for (const pg of ['methode', 'decisions']) {
    await page.goto(base + `${pg}/index.html`);
    verifier(await page.locator('main h1').count() >= 1, t(`${pg} : pas de titre`));
    verifier(!(await debordement()), t(`${pg} : défilement horizontal à 390 px`));
  }

  verifier(erreurs.length === 0, t(`erreurs dans la console : ${erreurs.join(' | ')}`));

  // Adresse inconnue (serveur seulement) : page « introuvable » en français, dont les liens mènent au site.
  if (base.startsWith('http')) {
    const rep = await page.goto(base + 'idees/n-existe-pas/');
    verifier(rep.status() === 404, t('adresse inconnue : statut 404 attendu'));
    verifier(await page.locator('html').getAttribute('lang') === 'fr' && (await page.locator('h1').innerText()).includes('introuvable'), t('page 404 en français absente'));
    const versCatalogue = page.getByRole('link', { name: 'Voir le catalogue des idées' });
    if (await versCatalogue.count() === 1) {
      await versCatalogue.click();
      await page.waitForLoadState();
      verifier(await visibles() === N, t(`page 404 : le lien vers le catalogue mène à ${page.url()}`));
    } else verifier(false, t('page 404 : lien vers le catalogue absent'));
  }
  await ctx.close();
}

// Sans JavaScript, toutes les cartes restent affichées.
async function sansJs(base) {
  const ctx = await navigateur.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(base + 'idees/index.html?statut=existant');
  verifier(await page.locator('#liste > .carte:visible').count() === N, '[sans JS] toutes les cartes doivent s’afficher');
  await ctx.close();
}

try {
  await essai('http', httpBase);
  await essai('file', fileBase);
  await sansJs(fileBase);
} finally {
  await navigateur.close();
  serveur.close();
}

console.log(`${ok} vérifications réussies, ${echecs} échec(s) — ${N} idées, ${pages.length} pages.`);
process.exit(echecs ? 1 : 0);
