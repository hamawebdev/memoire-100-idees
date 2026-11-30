# Findings: final-site, round 2 (last pass re-check), on commits f93e03b and df2d823

I used two instances:
- `fs2` (`instance.sh start --commit f93e03b`): D1, counts, links and display.
- `fs3` (`--commit df2d823`, which per the lead changes only the search code): the R6d language checks.

`src/data/ideas.json` is byte-identical in the two commits. D1 was done in a clean `git archive f93e03b` copy (scratchpad), following the README word for word. There were 5 full walks, each going from the home page into the catalogue, then card → fiche ×100, every filter, 99 searches, Enter/reload/Back, the home search box and every home link:
- `npm start` at 390 px;
- fs2 over HTTP at 1280;
- `npm run build` + `dist/index.html` from disk at 1280;
- fs3 over HTTP at 1280;
- fs3 from disk at 390.

None of them logged a console error, page error or HTTP status of 400 or more. Scripts and output are in `factory/evidence/final-site-2/`; the steps are the same as `factory/evidence/final-site-1/steps.txt`.

## Verified
D1: I followed the README exactly in a clean copy of f93e03b (no `dist/` at the start):
- `npm install` (5 s), then `npm start`: 106 pages built and served at http://localhost:4321. I walked it at 390 px: browse, search, filters, fiches, source links.
- `npx astro preview stop` stopped it.
- I deleted `dist/` and ran `npm install` and `npm run build`, then opened `dist/index.html` from disk. The same full walk at 1280 px gave identical results.
- The badges tell existing works from new ideas: 67 « Travail existant » with links, 33 « Idée nouvelle » without.
- The README now says plainly that `dist/` is not delivered and how to make it.

R6d: on df2d823, every language search finds every idea whose fiche lists that language (the same on HTTP and from disk):
- « darija » / « Darija » / « DARIJA » → 78 = all 78 fiches listing « Arabe algérien (darija) ». n° 35 is now found.
- « tamazight » / « amazigh » / « tamazigh » → 30: all 29 tagged, plus n° 88, whose text mentions tamazight. n° 11 is now found.
- « anglais » → 20 (all 19 tagged, plus n° 64 by its text). « arabe standard » → 50 (all 49, plus n° 67). « arabe algérien » → 87.
- « kabyle » → 16 and « chaoui » → 3: only the ideas that name them, as the lead specified. « mozabite » → 0, since no idea names it.
- Short forms now work: « pub » → 8 (the publicité ideas), « Tik Tok » = « tiktok » → 11, « chat gpt » = « chatgpt » → 20.

The other 90 queries from round 1 behave as before: accents, capitals, both apostrophes, several words, filters combined, the empty-result message, `<script>` inert, 300 characters. On f93e03b vs df2d823 only the kabyle/chaoui/mozabite queries differ, as intended.

R1c: The site shows 100 cards, numbered 1–100, with 100 distinct titles. Each has exactly one sous-domaine and one statut badge, and each of the 100 fiches (reached by clicking) shows its sous-domaine. This held in all 5 walks.

R6a, R6b, R6c: Every count matches the 100 fiches in all 5 walks:
- sous-domaines 17/14/10/12/10/10/9/10/8 = 100;
- existant 67 + nouveau 33 = 100;
- IA 42, Application 46, Site web 55, Sans technologie 7 (so 93 with technology), startup 6.

Each count was checked in four places: the select label, « N idée(s) sur 100 », the cards shown, and the home tiles and links.

R3: All 67 existing fiches have a source block, a link with `target=_blank` and an « Angle resté ouvert ». No new idea has a link, and each href equals the source url in the data. I clicked « Ouvrir le travail » on 23 works:
- 21 opened the named work, with title, author and year on the page: n° 1, 2, 3, 4, 8, 14, 17, 18, 31, 42, 50, 56, 60, 63, 64, 75, 76, 89, 95, 98, 100.
- n° 76 is the new source (BBA 2025, « La rétroaction corrective à l'écrit… », Ben Herira, Adjil, Benkhrefallah). It matches.
- For n° 60 the author's name is past the 2,500 characters the script reads from the page; its title and year match, as in round 1.
- n° 6 and 88 (HAL) show the anti-bot page; see below.

n° 100 Arabic display: the résumé now reads « (« مديرة », « قاضية », « ممرض »…) » in the right order at 390 and 1280 (`fiches/100-390-arabic.png`, `fiches/100-1280-arabic.png`).

Prev/next: both cards now end a cut title with « … » at 390 and 1280 (`fiches/53-390-prevnext.png`, `fiches/53-1280-prevnext.png`).

/methode/: it shows the full report: 2 tables, 7 lists, 1 ordered list, 28 links and no raw Markdown. At 390 px the wide tables scroll inside themselves and the page does not overflow. It now says 67 / 33 / 93 / 6 startup (n° 54, 55, 58, 80, 81, 88). Its per-sous-domaine table matches the fiches row by row, for existant, nouveau and with-technology. Its figures for country, type, role and languages match the data.

/decisions/: it shows D1–D17 (Décision / Pourquoi / Écarté, plus D17's bullet list) at 390 and 1280 with no overflow, apart from the stale sentence below.

## Failed
### LIM1: On /decisions/, D15's text contradicts its own heading and the site: « 7 idées … (n° 53, 54, 55, 58, 80, 81, 88) ».
- Steps: home → « Décisions » → D15.
- Expected: decisions written down « where I can read it later », consistent with what the site shows.
- Seen: the heading says « D15. 6 idées « startup » seulement ». The sentence under it says « le badge Startup n'est attribué qu'aux 7 idées … (n° 53, 54, 55, 58, 80, 81, 88) ». n° 53 no longer has the startup badge: the filter, the home page and Méthode all say 6, namely n° 54, 55, 58, 80, 81, 88. This is still the text at HEAD (`factory/DECISIONS.md` line 71).
- Where: `factory/DECISIONS.md`, D15 body: 7 → 6, and remove 53 from the list.

## Could not be exercised here
- R3 (part): n° 6 and 88 (theses.hal.science) show the Anubis anti-bot page to headless Chrome. Their href equals the source url, and in round 1 the HAL API returned the named title, author and year at those addresses.
- A real phone, other browsers, and double-clicking on Windows, as before.

## Also noticed
- « kabyle » does not find n° 86, whose « Angle resté ouvert » says « (arabe algérien ou kabyle) ». The angle text is not among the searched fields. This is minor, since n° 86 is found by « tamazight ».
- « mème » still finds the « même » ideas (30), a side effect of accent-insensitivity, as in round 1. Minor.

## Fixer (site), on final-site-2

### R6d: « kabyle » did not find n° 86. Fixed (commit 4897003)
- **Cause:** the search index left out several texts that the fiche shows: « Faisabilité », « Angle resté ouvert », the technology details, the startup paragraph, and the source's établissement and pays. The angle of n° 86 says « (arabe algérien ou kabyle) ».
- **Fix:** `indexRecherche()` in `src/lib/labels.mjs` now indexes every written text on the fiche, together with the labels as before.
- **Test:** `tests/site.test.mjs` builds its reference matcher from the same full visible text (`texteVisible`). « chaoui », « kabyle » and « mozabite » must find exactly the ideas whose visible text names them.
  - On the 3f69930 build, « kabyle » misses n° 86, and 13 other checks fail too, for example « linguistique » 47 instead of 49 and « tamazight » 30 instead of 31.
- **After the fix:** « kabyle » → 17 (n° 86 included), « chaoui » → 3, « mozabite » → 0.
- **Suites:**
  - Default build: `tests/site.test.mjs` gives 4378 checks, 0 failures, over HTTP and file://.
  - `npm run build:pages` then `tests/pages-base.test.mjs`: everything under `/memoire-100-idees/`, 0 failures.
