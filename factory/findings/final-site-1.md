# Findings: final-site-1 (last pass, site on the real 100 ideas), on commit c8cd64c

Instance `fs1` was started with `factory/tools/instance.sh start --commit c8cd64c --name fs1`. It was walked over HTTP and over file:// (`dist/index.html`), at 1280 px and at 390 px with touch. `npm start` was also run exactly as the README says, in a clean `git archive` copy of c8cd64c. Steps, scripts and raw output are in `factory/evidence/final-site-1/` (start with `steps.txt`). Each of my rows has a pointer note in `factory/evidence/<row>/final-site-1.txt`.

None of the four automated walks (HTTP/file × 1280/390) logged a console error, page error or HTTP status of 400 or more. Their filter and search results are identical to each other.

## Verified
R1c: The site shows exactly 100 cards, numbered 1 to 100 with no gaps and 100 distinct titles. Each card has exactly one sous-domaine badge and one statut badge. All 100 fiches were reached by clicking their cards (in all 4 walks). Each fiche shows its « Sous-domaine », one of the 9, and its h1 equals its card title.
R3: The 69 « Travail existant » fiches each show a source block with title, author, institution, year, type, a link (`target=_blank`) and an « Angle resté ouvert ». The 31 « Idée nouvelle » fiches show no link and a purple « Idée nouvelle » panel. Each idea's statut and link href equal `src/data/ideas.json`. I clicked « Ouvrir le travail » on 22 existing works and read the tab that opened:
- 15 showed the named work (title, author and year all on the page): n° 1, 2, 3, 4, 8, 14, 17, 18, 27, 42, 50, 56, 60, 89, 95.
- n° 22 (Chlef) also matched once its page had finished loading.
- n° 66 (ULaval) and 71 (UCLouvain): headless Chrome got « Request Rejected » / « Page bloquée ». The same URLs fetched with a browser user agent return the right title and author.
- DUMAS/HAL (n° 5, 6, 86, 88) show the Anubis anti-bot page to headless Chrome. For these I checked that the href equals the source url and that the HAL API returns the named title, author and year at that address. (`sources/sources.json`, `sources/src-*.png`)
R6: The site is an Astro static site. It builds 106 pages and works through `npm start` and from disk.
R6a: All 9 sous-domaine filters give 17/14/10/12/10/10/9/10/8 = 100. For each one, the count in the select label, « N idée(s) sur 100 », the cards shown and a count from the 100 fiches all agree. The home links and the Sous-domaines page give the same counts, with existant/nouveau per sous-domaine matching the fiches and the Méthode table.
R6b: « Travail existant » gives 69 and « Idée nouvelle » gives 31 (sum 100), from the select, the home badges and the home number tiles. In every case they match the fiches.
R6c: IA 43, Application 44, Site web 45, Sans technologie 5 and startup 7, each identical to the counts from the fiches' tech list and badges. 95 ideas involve at least one technology, as the home page says. The combination socio + nouveau + IA gives 0, which also matches the fiches.
R6e: All 100 fiches show every field: problématique, sous-domaine, résumé, méthode, corpus, faisabilité, langues, technology with its role, mots-clés, and for existing works the source and angle. All 7 startup fiches (53, 54, 55, 58, 80, 81, 88) show the « Projet startup » badge and the « Projet startup (« Un diplôme – Une startup ») » paragraph. Prev/next work, with none before n° 1 and none after n° 100. I looked at the screenshots of 29 fiches at both widths: no horizontal overflow and nothing overlapping.
R6f: No login, no account, no admin. The only « admin… » strings are in idea text (« administration algérienne ») and in the footer « sans compte ni administration ».
R6g: These paths were walked by clicking from the home page, over HTTP and file://, at 1280 and 390, and through `npm start`. The 404 page is in French.
REC3c: Every page is in French (lang fr), including the nav, filters, empty state (« Aucune idée ne correspond… »), the no-JS notice and the 404 page.
LIM1: /decisions/ renders all of D1–D16 (Décision / Pourquoi / Écarté), and is reachable from the nav and from the home page. /methode/ renders the full RAPPORT.md: both tables, lists, an ordered list and 28 working external links, with no raw Markdown left. Its statistics table matches the fiches exactly. At 390 px the wide tables scroll sideways inside themselves and the page does not overflow (`fiches/methode-390-table-scrolled.png`).

## Failed
### D1: The README's first way to open the site, « ouvrez le fichier dist/index.html », fails: there is no `dist/` folder.
- Steps: `git archive c8cd64c` (or look in the project folder `/mnt/data/ideas 100` as it is now), then follow README « Le plus simple : ouvrez le fichier `dist/index.html` dans votre navigateur (double-clic) ».
- Expected: « I can open the site… ». The README promises it opens with no Node, no server and no connection.
- Seen: `dist/` is in `.gitignore`. It is absent from commit c8cd64c and from the working tree (`ls -d dist` → No such file or directory). The owner who double-clicks has nothing to open. The second way, `npm install` + `npm start`, works as written: 5 s install, 106 pages built, served at http://localhost:4321, walked, then stopped with `npx astro preview stop` (`evidence/final-site-1/npmstart/`). The built site also works from disk once built (my file:// walks used the instance's build).
- Where: the hand-off and the README. Either build `dist/` into the delivered folder as the last step, or have the README say to run `npm install && npm run build` before opening `dist/index.html`.

### R6d: A language search misses ideas whose own fiche shows that language. « darija » finds 42 of the 78 darija ideas, « tamazight » 20 of 30.
- Steps: catalogue, type « darija ». The result is « 42 idée(s) sur 100 » and n° 35 is not in it. Open n° 35 (« Inchallah, el hamdoulillah, saha : valeurs pragmatiques des formules d'origine religieuse… »): its « Langues en jeu » reads « Français · Arabe algérien (darija) · Arabe standard ». The same happens with « tamazight »: 20 results, and n° 11 « Vitalité du kabyle dans le nord de la wilaya de Bordj Bou Arréridj » is not among them though its fiche shows « Tamazight (kabyle, chaoui, mozabite…) ». « mozabite » gives 0 although 30 fiches display the word.
- Expected: « search them ». The home page itself suggests « darija » and « tamazight » as example searches. A student searching for darija ideas is shown 42 and would believe that is all of them.
- Seen: 78 fiches list « Arabe algérien (darija) ». « darija » finds 42, and even « darija » or « arabe algérien » together find only 57. The 21 never found are n° 7, 15, 21, 25, 29, 30, 32, 33, 34, 35, 53, 55, 60, 73, 76, 82, 85, 86, 92, 94, 99. Of the 30 Tamazight fiches, « tamazight » misses n° 2, 11, 57, 82, 83, 85, 86, 87, 92, 93, 97. The language labels shown on the fiche are not in the search index; PLAN C6 leaves `langues` out of the searched fields. (`evidence/final-site-1/walk-http-1280.json`, key `search`)
- Where: `indexRecherche()` in `src/lib/labels.mjs`, which builds `data-texte` on the catalogue cards. It indexes the sous-domaine and technology labels but not `langues`. Adding the language labels (LANGUES[...]) to `champs` would fix it.

Apart from these two points, search works. 90 queries were run, with and without accents, in capitals, with both apostrophes, with several words, and combined with filters. Every result set equals my independent matcher, apart from expected extras from indexed labels: sous-domaine, technology and « startup ». Examples:
- « publicité » / « publicite » / « PUBLICITÉ » → 8
- « TikTok » → 11
- « ChatGPT » / « chatgpt » → 21
- « IA » → 45 (the 43 IA-tagged ideas plus 2 whose text mentions the IA)
- « Praat » → 9
- « alternance codique » → 15
- « Bordj Bou Arréridj » / « bordj bou arreridj » → 45
- « néologie » / « neologie » → 11
- « kabyle » → 16
- « œuvre » / « oeuvre » → 2
- « zzzz » → 0 with the empty message
- `<script>` → inert, 0 results
- 300 characters → 0, and the layout holds

Enter, reload, Back from a fiche and the home search box all keep the query (HTTP and file://).

## Could not be exercised here
- R3 (part): for the DUMAS/HAL links (n° 5, 6, 86, 88) the page that opens could not be seen, because headless Chrome gets the Anubis anti-bot page. The href was checked against the source url, and the HAL API confirmed title, author and year. ULaval (66) and UCLouvain (71) blocked headless Chrome. They were confirmed with curl and a browser user agent.
- A real phone, Firefox/Safari, and double-clicking on Windows: as RUN.md says, only Chrome at 390 px with touch was available.

## Also noticed
- **Accent folding makes « mème » equal « même ».** « mème » / « meme » gives 31 ideas, of which only about 4 are about memes (46, 47, 48, 62). The others contain « même ». This is a side effect of the requested accent-insensitive search, and minor.
- **Common short forms find nothing.** « pub » (3 letters, whole-word rule), « Tik Tok » and « chat gpt » all give 0. Minor.
- **Arabic examples are reordered on n° 100.** The résumé's « (« مديرة », « قاضية », « ممرض »…) » is drawn with its guillemets and commas out of place (« (« ,« مديرة» « قاضية »… »), a bidi effect of Arabic inside a French paragraph (`fiches/100-390-arabic.png`). Only this fiche has Arabic script. Wrapping each Arabic word in `<bdi>` would fix it.
- **Prev/next titles are cut without an ellipsis.** The « N° x → » cards cut the next idea's title with no « … » (« Repérer les néologismes de la presse algérienne en ligne : extraction semi-automatique et observatoire »), while the « ← » card does show « … ». Cosmetic.
- **D6 and Méthode give different thresholds.** On /decisions/, D6 says « Chacun compte au moins 5 idées. La didactique est plafonnée à 12 », while Méthode §5 says « au moins 8 idées chacun ; didactique limitée à 9 ». They are not contradictory (one is a rule, the other the outcome), but a reader may stumble on it.

## Fixer (site), on the final-site-1 findings

### R6d: language search. Fixed (commit 88659be)
- Reproduced with the 100 ideas and the old index: « darija » found 42 of the 78 ideas tagged arabe-algérien, « tamazight » 19 of 29, « mozabite » 0 of 29, « chaoui » 3, « anglais » 17 of 19, and « arabe standard » 14 of 49.
- Cause: `indexRecherche()` did not include the `langues` labels that the fiche shows.
- Fix: each idea's language labels (C3: Français, Arabe standard, Arabe algérien (darija), Tamazight (kabyle, chaoui, mozabite…), Anglais) are added to its index. « Autre » is left out, because it is a common word.
- Results after the fix: every tagged idea is found. darija 78/78, kabyle 29/29, chaoui 29/29, mozabite 29/29.
- Some counts exceed the tagged count. The extra ideas mention the language in their own text without carrying the tag:
  - tamazight: 30 found, 29 tagged.
  - anglais: 20 found, 19 tagged.
  - arabe standard: 50 found, 49 tagged.
  - « arabe algérien »: 87 found. Words are matched separately (AND), not as a phrase, so ideas tagged « Arabe standard » that say « algérien » elsewhere are included. I kept the AND rule (decision): a phrase rule would change every multi-word search.
- Test: for darija, arabe algérien, tamazight, kabyle, chaoui, mozabite, anglais and arabe standard, every idea tagged with that language must be among the results. The count must also equal the reference matcher. This fails on 36bb2f5 (see the list above) and passes after the fix.

### D1: README, `dist/` missing. Fixed (commit 08e9529)
- `npm install` then `npm start` is now the main way to open the site, followed by how to stop the server.
- Then « Sans serveur, depuis le disque » says that `dist/` does not ship with the project, and to run `npm install` then `npm run build` before double-clicking `dist/index.html`. It also notes that `npm start` builds that folder as well.
- Checked: an instance (a copy of the tree, `npm install`, `npm run build`) has `dist/index.html`, and the file:// walks of the tests use it.

### Also noticed: fixed
- **Short forms** (88659be): « pub » finds the ideas with publicité, publicitaire and the like. Any word starting with « publicit » adds « pub » to the index: 8 results, 0 before. « Tik Tok » and « tik-tok » equal « TikTok » (11, 0 before). « chat gpt » equals « ChatGPT » (20, 0 before). This goes through the two-way abbreviation table (`SIGLES` gained tiktok ↔ tik tok and chatgpt ↔ chat gpt) plus a small `ABREGES` table (pub ← publicit). Tests are in `tests/site.test.mjs` and fail on 36bb2f5.
- **Arabic on n° 100** (6541e06): runs of Arabic script are wrapped at render time in `<bdi dir="rtl" lang="ar">` (`src/lib/bidi.mjs` and `src/components/Texte.astro`). This covers the fiche's titre, question, résumé, méthode, corpus, faisabilité, tech details, startup, source titre and angle, and the card's titre and question. The guillemets and commas now stay in place: « (« مديرة », « قاضية », « ممرض »…) ». Test: on every fiche whose idea contains Arabic script, no Arabic text node may sit outside a `<bdi>`. This fails on 36bb2f5. Evidence: `factory/evidence/R6d/final-fix/n100-arabic-{before,after}-390.png`.
- **Prev/next « … »** (6541e06):
  - Cause: Chrome does not draw the line-clamp ellipsis on a right-aligned line. Seen on n° 53 at 390 px, where the card for n° 54 cut « néologismes de la » with no « … ». With `text-align: left` on the same element, the « … » appears.
  - Fix: the title in the « N° x → » card is now left-aligned. The « N° x → » heading stays on the right.
  - Test: no clamped prev/next title may be right-aligned. Checked on the fiche before the longest title. This fails on 36bb2f5.
  - Evidence: `prevnext-{before,after}-390.png`.
- Not changed: « mème/même » (lead's decision), and D6 against Méthode (not in my paths).

Full suite on the fixed tree with the current 100 ideas: 4384 checks, 0 failures (HTTP and file://). On the build of 36bb2f5, 44 failures, all from the new checks. `src/data/ideas.json` was not touched.

### R6d correction (lead's decision): language labels without their examples. Fixed (commit c7a7e37)
- What was wrong: with the full label « Tamazight (kabyle, chaoui, mozabite…) » in the index, « chaoui », « kabyle » and « mozabite » each returned all 29 Tamazight ideas, which misleads the reader.
- Fix: the index now uses `LANGUES_RECHERCHE` in `src/lib/labels.mjs`: Français, Arabe standard, « Arabe algérien darija », « Tamazight », Anglais. « Autre » is not indexed.
- Results: tamazight → 30 (all 29 tagged, plus one idea that names it). darija → 78/78. chaoui → 3 (n° 13, 48, 51). kabyle → 16. mozabite → 0. These now match only the ideas whose own text names them.
- Test: « chaoui », « kabyle » and « mozabite » must give exactly the ideas whose own fields name them. The tagged-ideas check still covers darija, arabe algérien, tamazight, anglais and arabe standard.
- On f93e03b the 3 new checks fail, over HTTP and over file:// (6 failures). After the fix: 4378 checks, 0 failures.

### Publishing on GitHub Pages under /memoire-100-idees/ (lead's decision). Done (commit f24eb4a)
- **Problem:** the 404 page used root-absolute links (`/idees/`…). On `hamawebdev.github.io/memoire-100-idees/` they would leave the site. Reproduced: I built the code of df2d823 with the prefix and served it under `/memoire-100-idees/`. From the 404 page, « Voir le catalogue des idées », « Accueil », « Méthode » and the others led to `http://…/idees/`, `http://…/` and so on, outside the prefix.
- **Fix:**
  - `astro.config.mjs` now reads `base: process.env.SITE_BASE ?? '/'`.
  - `package.json` gains `build:pages` (`SITE_BASE=/memoire-100-idees/ astro build`) and `test:pages`.
  - `src/lib/chemin.mjs` reads `import.meta.env.BASE_URL`. `lienAbsolu()` builds the 404 page's links (in `Base.astro` with `liensAbsolus`, and in `404.astro`) from that base.
  - `racine()` strips the base from `Astro.url.pathname` before counting the depth. Without that, Astro's base-prefixed pathname would have added one `../` too many to every relative link.
  - Relative links elsewhere are unchanged.
- **Proof, base build:** `tests/pages-base.test.mjs` serves `dist/` under `/memoire-100-idees/` the way GitHub Pages does (an unknown address gets the project's 404.html) and runs in headless Chrome at 390 px. All of these held:
  - the home page, the catalogue (100 cards), the search « darija » (78), the first fiche and « N° 2 → » all stayed under the prefix;
  - a search from the home page (« TikTok », 11) stayed under the prefix;
  - 3 unknown addresses (`/memoire-100-idees/nexiste-pas/`, `/idees/999/`, `/a/b/c/d`) gave status 404 and the French page. All 10 of its links were under the prefix, and clicking each of « Voir le catalogue des idées », Sous-domaines, Accueil, Méthode and Décisions led to a real page under the prefix;
  - a crawl of 2010 internal links over 106 pages found 0 links outside the prefix and 0 pages in error;
  - no request left the prefix, and there were 0 JS errors.

  On the df2d823 build with the prefix, the 404 checks fail (links go to `/idees/`, `/` and so on).
- **Proof, default build unchanged:** the default build (`npm run build`, as used by `npm start` and file://) on the working tree passes `tests/site.test.mjs`: 4378 checks, 0 failures, over HTTP and file://. Its `dist/` is byte-identical to the df2d823 build except `decisions/index.html`, which differs only because another agent has an uncommitted D18 in `factory/DECISIONS.md`.
- **Note:** `build:pages` uses the POSIX `VAR=value cmd` syntax, so it runs on Linux/macOS or GitHub's runners, not in Windows cmd. The owner's own `npm start` does not use it.
