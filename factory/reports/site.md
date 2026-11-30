# site — notes

## Done
- Spine (b8439b9): Astro 7.4.13 static, `npm start` = build + preview; seed `src/data/ideas.json` (6 « [EXEMPLE] » records); `scripts/validate-ideas.mjs` (`npm run check:data`, `npm run check:data:final`).
- Pages (C6): `/` accueil (totaux, recherche, entrées statut / technologie / sous-domaine), `/idees/` catalogue (filtres sd, statut, tech incl. « sans technologie », startup, recherche sans accents ni casse, état dans `?sd=&statut=&tech=&q=&startup=`, « N idée(s) », sans JS toutes les cartes), `/idees/<num>/` fiche (tous les champs C1 sauf `preuve`, source avec lien target=_blank rel=noopener + « Lien ouvert et vérifié le … », angle resté ouvert, préc./suiv.), `/sous-domaines/` (9 sections, compteurs, liste des titres, lien vers le catalogue filtré), `/methode/` (research/RAPPORT.md) et `/decisions/` (factory/DECISIONS.md) rendus au build, avis « en cours de rédaction » si absent.
- `tests/site.test.mjs` (`npm test`, after a build): every expected page exists, no module script / external CSS / absolute href, every internal link resolves; then in Chrome at 390 px, over HTTP and over file://: nav, card count, each filter vs counts computed from ideas.json, combined filters, reset, accent/case-insensitive search, empty state, deep link, home search, detail fields, source link attrs, sous-domaines lists all, no horizontal overflow, no console errors; plus no-JS shows all cards.
- README.md (français): how to open (dist/index.html or npm start), what is on the site, how to re-check after editing data.

## Evidence (run 2026-11-30, instances site1–site4 from the working tree, all stopped)
- `node tests/site.test.mjs` in the instance: 473 checks, 0 failures (6 seed ideas, 11 pages).
- Same test on a synthetic 100-record copy of the data (instance folder only, long titles and long URLs): 3921 checks, 0 failures, 105 pages.
- Screenshots looked at (factory/tmp/site/): home-1280, home-390, cat-390, fiche1-390, fiche14-390 (100-record), cat-sd-1280 (100-record), sd-390, dec2-390, file-walk.png (file:// home → menu « Les 100 idées » → statut=existant + « ALTERNANCE » → 1 idée, URL carries the query). No overflow, no console problems.

## Decisions
- `build.format: 'directory'` + every internal link an explicit relative `…/index.html` (src/lib/chemin.mjs): works under any static server and from file://.
- Styles inlined (`inlineStylesheets: 'always'`), one `is:inline` script (catalogue). Favicon inline data: URI (no 404, no file:// failure).
- System font stacks (serif titles, sans text), no web fonts: works offline and from disk.
- Validator treats the C1 « 60–150 words » résumé rule as an error; `--final` also rejects « [EXEMPLE] » titles and example.org URLs.
- Markdown (/methode/, /decisions/) rendered at build with `marked`, `breaks: true` so « Décision / Pourquoi / Écarté » lines stay on their own lines; external links open in a new tab.
- « Projet startup » filter and home entry shown with their count; home entry hidden when count is 0, catalogue checkbox always present (contract).
- Search covers titre, question, résumé, méthode, corpus, mots-clés, source titre/auteur (C6); multi-word queries match ideas containing every word.
- Mots-clés on a fiche link to the catalogue searched on that keyword; the sub-field badge links to the filtered catalogue.

## Notes for others
- /methode/ and /decisions/ are rendered at build time: rebuild after RAPPORT.md / DECISIONS.md change.
- The final `dist/` for the owner must be built after curation (`npm run build`).
