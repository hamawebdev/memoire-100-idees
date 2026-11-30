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
