# Findings: site, round 1, on commit fd29d1a

Instance `ts1` started with `factory/tools/instance.sh start --commit fd29d1a`. Data: the 6-record seed (« [EXEMPLE] »). Walked over HTTP (`http://127.0.0.1:42251/`) and over file:// (`dist/index.html`), at 390×844 (touch) and 1280×900, in headless Chrome with locale fr-FR. Also checked: no-JS catalogue, and `astro preview` on the same build. The walk scripts (Playwright) are in the scratchpad. Their logs and screenshots are under `factory/evidence/<row>/`.

## Verified
R6: An Astro 7.4.13 static site with 11 pages. Every page was reached by clicking from the home page: home, catalogue, 6 fiches, sous-domaines, méthode, décisions. This works over HTTP and from `dist/index.html` on disk. There was no directory listing, no console error, no failed request and no horizontal scroll at 390 px. Without JS, the catalogue shows every card. Evidence: `factory/evidence/R6/`.
R6a: Browsing by sous-domaine works from three places. The home page « Par sous-domaine » links, the catalogue select and the Sous-domaines page (9 sections with counts and titles, « Ouvrir dans le catalogue ») each give exactly the matching ideas. The select and the URL (`?sd=`) reflect the choice, and an empty sous-domaine shows « Aucune idée ne correspond… ». Evidence: `factory/evidence/R6a/`.
R6b: The home badges and the Statut select give existant → n° 1, 3, 6 and nouveau → n° 2, 4, 5. Cards and fiches label each idea « Travail existant » or « Idée nouvelle ». An existant fiche shows the source and the « Angle resté ouvert ». Evidence: `factory/evidence/R6b/`.
R6c: The home technology links and the Technologie select give IA → 1, 2; Application → 1, 5, 6; Site web → 2, 3; Sans technologie → 4. Startup → 2. All of these match `ideas.json`. Each fiche lists every technology with its role (objet d'étude / outil d'analyse / livrable). Evidence: `factory/evidence/R6c/`.
R6e: Opened all 6 fiches by clicking and by « N° x → » / « ← N° x ». Every field of the record is shown in French except `preuve`. The source link « Ouvrir le travail (nouvel onglet) » opened a new tab on the work's URL while the fiche stayed open. « Retour au catalogue » and the mot-clé links work, and the back button from a fiche restores the filtered catalogue exactly. Evidence: `factory/evidence/R6e/`.
R6f: There is no login and no admin. The site is 11 static pages. The only forms are two GET search forms. There is no password, email or file field, no fetch() and no storage. Evidence: `factory/evidence/R6f/steps.txt`.
REC3c: All pages have `lang="fr"`. The navigation, labels, buttons, counters, empty state, aria-labels and fiche headings are in French at both widths. Evidence: `factory/evidence/REC3c/`.
LIM1: Nav « Décisions » leads to « Décisions prises », which renders all 9 decisions D1–D9 of `factory/DECISIONS.md` (identical to the file at fd29d1a). Each has its Décision, Pourquoi and Écarté lines. Markdown is rendered and nothing overflows at 390 px. This was checked over HTTP and file://. Evidence: `factory/evidence/LIM1/`.

## Failed
### R6d: Searching « IA », the example the site itself suggests, returns every idea, including those with no AI.
- Steps:
  1. Start a fresh instance from fd29d1a.
  2. Open `dist/index.html`. The home search box placeholder reads « ex. darija, publicité, IA, Praat, tamazight… ».
  3. Type `IA` and press Enter (or open fiche n° 2 and click its mot-clé « IA »).
- Expected: "search them". A search for IA should find the ideas about IA.
- Seen: « 6 idée(s) ». The results include n° 3, 4, 5 and 6, which involve no AI; n° 4 has no technology at all.
  - The search matches substrings after removing accents, so « ia » is found inside « étudiant(s) » and « commerciales ».
  - On the final data this gets worse: of the 175 candidate records in `factory/work/candidates/`, 172 contain « ia » in the searched fields, while only 79 are tagged IA. Searching « IA » would return nearly all 100 ideas.
  - Short searches such as « app » have the same problem (it matches « apprenants » and « approche »).
  - Evidence: `factory/evidence/R6d/search-IA-from-home-390.png` and `.txt`, and `factory/evidence/R6d/walk-http-390/walk.log` (lines `q="IA"`, `q="ia"`).
- Where: `src/pages/idees/index.astro` lines 90–113. Each word of the query is matched with `indexOf` anywhere in `data-texte`. Possible fixes are to match at the start of a word, and to include the technology labels (IA / application / site web) in the searchable text so that « IA » finds the IA ideas. Choosing the fix is for the fixer.
- Everything else under R6d passed:
  - case and accents (ALTERNANCE, neologismes, Néologismes, NÉOLOGISMES, arreridj)
  - curly and straight apostrophes
  - multi-word queries, source author, mots-clés
  - nothing found (empty message plus « Tout afficher »), a query of spaces only
  - search combined with filters, deep links, reload, the home search box


#### Fixer (site-1), R6d: Fixed
- Seen failing on a worktree instance: `?q=IA` gave « 6 idée(s) ». `?q=app` gave 1 (« apprenants »).
- Cause: the catalogue script matched each query word with `indexOf` anywhere in a flat normalised text, so « ia » was found inside « étudiants » and « commerciales ». The technology and sous-domaine labels were not in the searched text.
- Fix (commit 0100bc7): at build time each idea gets a word index (`indexRecherche` in `src/lib/labels.mjs`). It holds the normalised words of titre, question, résumé, méthode, corpus, mots-clés, source titre/auteur, the sous-domaine label and the technology labels (IA / Application / Site web). It also links the sigles to their long forms both ways: IA ↔ intelligence artificielle, TAL ↔ traitement automatique des langues, FLE ↔ français langue étrangère, FOS, FOU. In the browser, a query word of 3 letters or fewer must be a whole word (or that word plus « s »). A longer query word matches the start of a word. Apostrophes and hyphens separate words (« l’IA » → l, ia). Matching stays case- and accent-insensitive, and every query word must be found.
- Decision: the whole-word cutoff is 3 letters or fewer. It covers IA, TAL, FLE, FOS, app and B1. Longer words keep word-start matching, so « néolog » still finds « néologismes ». « linguistique » no longer finds « sociolinguistique », which follows the owner's intent of matching words, not substrings.
- Tests (`tests/site.test.mjs`): the searches « IA », « ia », « l’IA » and « intelligence artificielle » must each give exactly the ideas tagged IA or containing the whole word. « app » matches whole words only. « application » and « site web » find every tagged idea. Each sous-domaine label finds its ideas. On the old build (HEAD before the fix) these fail: « IA » gives 6 instead of 2, « app » gives 1 instead of 0, and the sous-domaine labels are not found. On the fixed build: 514 checks, 0 failures, over HTTP and file://.
- Seen afterwards on the seed: IA → n° 1, 2. intelligence artificielle → 1, 2. FLE → 2. application → 1, 5, 6. site web → 2, 3. app → 0. ALTERNANCE, neologismes, Néologismes, arreridj → still 1 each. No console errors.
- On the 200 records in `factory/work/candidates/`: « IA » now matches 94 records, against 92 tagged IA (before the fix, nearly all records matched).

- **Adjustment (lead's decision), commit 72869d3:** query words of 4 or more letters now match anywhere inside a word, as before the fix (« linguistique » finds « sociolinguistique », « discours » finds « métadiscours »). Words of 3 letters or fewer stay whole-word (plus « s »). This replaces the earlier « longer words match word starts » decision. New test: « linguistique », « discours » and « logie » must give the ideas whose index contains them anywhere, including those containing « sociolinguistique », « metadiscours » and « neologie ». On the word-start build (2dff92d), « logie » gives 0 instead of 3. On the new build: 526 checks, 0 failures, over HTTP and file://. Seen on the seed: IA → 1, 2. app → 0. linguistique → 1, 4. logie → 1, 3, 6. FLE → 2.

#### Fixer (site-1), Also noticed (asked by the lead): Fixed
- **French 404** (commit e6938e6): there was no 404 page. The test server returned « 404 Not Found » and `astro preview` showed Astro's English page. Added `src/pages/404.astro` (« Page introuvable », `lang="fr"`). Because it is served at any address, its links start from the server root: `Base.astro` got an optional `liensAbsolus` prop, and the other pages are unchanged. Checked at `/nexiste/` and `/idees/foo/bar/` on the instance server, and with `astro preview`: status 404, the French page, and the nav works. Test: an unknown address under HTTP must return 404 with the French page, and its catalogue link must show all the cards. This fails on the old build. Evidence: `factory/evidence/R6d/fix-404-390.png`.
- **Home search hint cut off at 390 px** (commit 897d768): the placeholder is now « ex. darija, IA, Praat… », and the full list is shown under the box as « Par exemple : darija, publicité, IA, Praat, tamazight, ou le nom d’un auteur. » (linked with `aria-describedby`). Test: the measured placeholder width must fit inside the input at 390 px. This fails on the old build. Evidence: `factory/evidence/R6d/fix-home-hint-390.png`.
- **Sous-domaines « · » at 390 px** (commit 897d768): the dot had no space after it (Astro dropped the whitespace before the `<a>`) and began the line. It now ends the counts line (« … nouvelle(s) · »), with spaces on both sides, and the link wraps after it. Tests: spaces around « · », and « · » never at the start of a line. Both fail on the old build. Evidence: `factory/evidence/R6d/before-sd-separator-390.png` and `fix-sd-separator-390.png`.
- **README, stopping the preview server** (commit 038b0d7): seen that `astro preview` (Astro 7.4.13) runs in the background and prints « Stop: astro preview stop ». The README now gives `npx astro preview stop` and `npx astro preview status`, and Ctrl+C when it runs in the foreground. Checked: `npx astro preview stop` stopped it, after which `curl` got no answer. I edited README.md, outside my listed paths, because the lead asked for it.
- Not changed (not asked): Back-button history on filter changes.

## Could not be exercised here
None of the rows was blocked. The following could not be shown on this machine, and the nearest thing was checked instead:
- A real phone: checked in Chrome at 390 px with touch emulation.
- Browsers other than Chrome.
- Double-clicking `index.html` on the owner's own Windows machine: checked with file:// in headless Chrome on Linux.
- The source links point to example.org in the seed, so whether a link really opens the work named can only be judged in the last pass with the real 100.

## Also noticed
- Back button: changing filters or typing a search updates the URL without adding history entries. A single Back from a filtered catalogue therefore goes to the page before the catalogue (for example the home page), not to the previous filter. Back from a fiche does restore the filtered list. The owner's words do not cover this, so I judged it acceptable and did not count it as a failure.
- A mistyped URL under `npm start` (`astro preview`) shows Astro's default English page « 404: Not Found » (`lang="en"`). Under file:// it is the browser's own error. The site has no French 404 page. This is minor: no link inside the site leads there.
- Sous-domaines page at 390 px: the separator « · » before « Ouvrir dans le catalogue » wraps to the start of the next line, with no space after it (`factory/evidence/R6a/sd-page.png`). This is cosmetic.
- The home search placeholder is cut off at 390 px (« ex. darija, publicité, IA, P »). This is cosmetic.
- In Astro 7, `npm start` leaves the preview server running in the background ("Stop: astro preview stop"). The README should say how to stop it, if it does not already.
- The header and nav say « 100 idées » / « Les 100 idées » while the seed has 6. This is expected until curation; the page headings (« Les 6 idées ») are computed from the data.
- The search query is not escaped as HTML: `?q=<script>…` is only shown inside the input field and is not executed.
