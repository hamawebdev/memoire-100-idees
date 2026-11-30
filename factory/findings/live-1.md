# Findings: live (published site), round 1, on commit 93bd322

**What was walked.** I walked the released site at https://hamawebdev.github.io/memoire-100-idees/ in headless Chrome (fr-FR) at 1280 px and at 390 px (phone, touch). No local instance was started.

**The live site is commit 93bd322.** The /decisions/ page carries the D9 wording that 93bd322 introduced, and the 100 fiches match `src/data/ideas.json` at 93bd322 on every field compared (see R6e). A copy of that data is in `factory/evidence/live/ideas-93bd322.json`.

**Walk on 30 Nov 2026.** The network dropped twice during the source-link pass. The interrupted links were re-run once it was back (`sources-rerun*.log`).

**Evidence** (all in `factory/evidence/live/`):
- Scripts: `walk.mjs`, `sources.mjs`, `back.mjs`.
- Logs: `w1280.log`, `w390.log`, `sources*.log`, `back.log`.
- Results: `w1280/walk.json`, `w390/walk.json`, `sources-final.json`.
- Screenshots: `w1280/`, `w390/`, `src*/`.

Every page was reached by clicking from the home page, the same way at both widths. Pages I reached by typing an address are named as such.

## Verified

**D1.** I opened the address, browsed and searched, told existing works from new ideas, followed the links and opened fiches to pick one. Everything worked at 1280 and 390, with no console errors except the expected 404s on mistyped addresses.
- The home page shows 100 ideas, 67 existing works, 33 new ideas, and 93 using IA, an application or a website.
- Clicking each figure gives a catalogue with that many cards: 100, 67 and 33. 67 + 33 = 100.

**R1c.** The catalogue shows exactly 100 cards, n° 1 to 100, with 100 distinct titles. Every card and every fiche carries its sous-domaine.
- The sous-domaine on each of the 100 fiches equals the data.
- The 9 sous-domaine counts add up to 100 (17, 14, 10, 12, 10, 10, 9, 10, 8).
- These counts are the same in the select, on the home page and on /sous-domaines/. Each « Ouvrir dans le catalogue » link opens exactly that many cards.

**R3.** All 100 fiches were checked against the data, at both widths.
- **The 67 « Travail existant » fiches:**
  - show a « Travail existant sur lequel s'appuyer » block with titre, auteur, établissement, année, type and the link;
  - show the « Angle resté ouvert »;
  - match the data on source title and author.
- **The 33 « Idée nouvelle » fiches:** show « Idée nouvelle — Aucun travail de fin d'études n'est cité » and have no link.
- No fiche carries both labels.

**R3c.** On all 67 existing-work fiches, the « Ouvrir le travail (nouvel onglet) » link has an href equal to `source.url` and `target=_blank`.
- **56 of 67** were clicked in the browser. The new tab opened the named work, showing its title and author (`sources-final.json`, `src*/src-NNN.png`). This covers every Algerian repository (BBA, Sétif 2, Bouira, Biskra, Batna 2, Tlemcen, Tiaret, Ouargla, Chlef, M'sila, UMMTO), IMIST Toubkal, ULiège, UNIGE and UMontréal.
  - On n° 16 and 50 the author was read off the screenshot.
  - On n° 63, 92 and 100 (DSpace at Sétif 2) the page rendered the title. The author was confirmed through the repository's DSpace API (`setif2-api.txt`).
- The 11 that headless Chrome could not open are listed below under « Could not be exercised ».

**R6a.** Browsing by sous-domaine works three ways: from the select, from the home page entries and from /sous-domaines/.
- Each of the 9 values shows exactly the fiches of that sous-domaine in the data. The visible set was compared number by number, not only the count.
- The URL mirrors the filter (`?sd=…`).

**R6b.** The statut filter works: « Travail existant (67) » shows exactly the 67 existant ideas, and « Idée nouvelle (33) » exactly the 33 nouveau ones.
- The home links `?statut=existant` and `?statut=nouveau` give the same result.

**R6c.** The technology filter works: IA 42, Application 46, Site web 55, Sans technologie 7. Each shows exactly the matching set in the data.
- « Projet startup seulement (6) » shows n° 54, 55, 58, 80, 81 and 88, and only those fiches carry the « Projet startup » badge.
- **Filters combine.** Sociolinguistique + nouveau + IA correctly gives 0 and shows the « Aucune idée… » message.
- **Back button.** I filtered phonétique + existant + « Praat » (8 cards), opened a fiche and pressed Back. The 8 cards and the three fields were restored (`back.log`).

**R6d.** Search is case- and accent-insensitive, and multi-word queries match all words.

| Query | Results |
|---|---|
| darija / Darija / DARIJA | 78 |
| tamazight / Tamazight | 31 |
| ChatGPT / chatgpt | 20 |
| publicité / publicite / PUBLICITE | 7 |
| Praat / praat | 10 |
| Bordj Bou Arréridj / bordj bou arreridj | 49 |
| alternance codique / Alternance Codique | 14 (also with Enter in the field) |
| néologie / neologie | 11 |
| Sétif / setif | 12 |
| « intelligence artificielle » / « IA » | 44 |
| zzzxqw | 0, with the « Aucune idée » message |
| Aissaoui (an author name) | 1 |

- I compared the counts with the text actually shown on the 100 live fiches (`expect2.py`, `expect-search.json`) and found no false hits.
- The home search box (« tamazight » + Enter) leads to the catalogue with 31 results and the query kept in the field.
- Search combines with the filters: darija + nouveau gives 24. That state survives a reload through the URL.
- One gap is listed under « Also noticed ».

**R6e.** All 100 fiches open and show:
- problématique, sous-domaine, résumé, méthode, corpus, faisabilité, langues, the technology with its role, mots-clés (as links), source or « Idée nouvelle », and prev/next;
- these fields equal to the data: titre, question, sous-domaine, résumé, statut, technologies, startup, source titre, auteur and URL;
- méthode, corpus, faisabilité and langues present (their text was not compared word for word).

I clicked 24 fiches from the catalogue and screenshotted each at both widths: n° 1, 5, 11, 20, 24, 33, 39, 45, 52, 57, 63, 68, 74, 79, 86, 93, 97 and 100, plus every startup fiche (54, 55, 58, 80, 81, 88).
- On those screenshots, no text overlaps or is cut off, and no page is wider than the screen at 390 (overflow check run on all 100 fiches and every page).
- Navigation from n° 50 works: next goes to 51, prev back to 50, and « ← Les 100 idées » returns to the catalogue.

**R6f.** Nothing to log in to and nothing to administer. Across the whole site:
- the only forms are the two GET search/filter forms;
- there is no password field and no account or admin link;
- the footer says « sans compte ni administration ».

**REC3c.** The site is in French. Every page has `lang="fr"`, and the nav, labels, filters, badges, counts and empty message are all in French. The 404 page is in French too.
- The only other-language content is the source titles of works that are themselves in English (e.g. n° 50) and Arabic examples marked `lang="ar"`.

**LIM1.** /decisions/ (reached from the nav) shows D1–D18 readably at 1280 and 390.
- **D18 is now true:** the address serves the site, the public repository `hamawebdev/memoire-100-idees` exists (HTTP 200), and it has the branches `gh-pages` and `main`.
- **D9's new wording** (« consignée dans les fichiers de vérification du projet ») is what the live page shows.
- **/methode/** shows the report, which covers 10 countries and the source types.

**Mistyped addresses.** I typed five wrong addresses: `idees/101/`, `idée/`, `methodes/`, `idees/0` and `sous-domaine`.
- Each returns HTTP 404 with the French page « Page introuvable ».
- All of its links point under `/memoire-100-idees/`. Clicking each of its 9 links lands on a 200 page inside the site.

**Links leaving the site.** I audited every link on 106 pages: home, catalogue, sous-domaines, méthode, décisions, the 100 fiches and the 404 page.
- The only external links on the fiches are the 67 source links.
- /methode/ has 28 further external links. They are the repositories and the legal texts that the research report cites as its sources (arrêtés 008, 1082 and 362 and décret 22-208 on fac.umc.edu.dz, plus univ-msila.dz). I counted these as source links (decision below).
- They answer HTTP 200 (`methode-links.txt`). dspace.univ-ouargla.dz was briefly unreachable during the walk, then answered again; its works n° 18, 65 and 98 opened.

## Failed
None.

## Could not be exercised here

**R3c (part): 11 source links could not be opened in headless Chrome** because the remote sites block automated browsers. For each, href = `source.url` was checked on the fiche, and the work was confirmed another way:
- **HAL / DUMAS (n° 6, 15, 30, 69, 86, 87, 88):** headless Chrome gets the « Oh non ! » anti-bot page. The HAL API returns, for each halId, the exact title and author the fiche names (`hal-api.txt`).
- **UCLouvain (n° 71, 77, 90):** headless Chrome gets « Page Web bloquée » from the UCLouvain firewall (`src/src-071.png`).
- **ULaval (n° 66):** headless Chrome gets « Request Rejected ».
- For the UCLouvain and ULaval links, a plain request with a normal browser user-agent from this same Algerian connection follows the redirect. It gets HTTP 200, and the page's `citation_title` and `citation_author` match the fiche (`curl-uclouvain-ulaval.txt`). An ordinary browser in Algeria should therefore reach them.

**Only Chrome on Linux was available.** No real phone (390 px is Chrome with touch emulation), and no Firefox, Safari or Windows.

## Also noticed

**Search misses the tamazight varieties named under « Langues en jeu ».** This is minor and outside the failures, since R6d's queries work.
- Every fiche involving tamazight shows « Tamazight (kabyle, chaoui, mozabite…) ». That is 29 fiches, n° 9 for example.
- Searching « mozabite » gives 0 idée(s) (`search-mozabite-1280.png`, `fiche-009-mozabite.png`), « chaoui » finds 3, and « kabyle » finds 17.
- So the language label is not in the search text, although 4897003 says search covers every text shown on a fiche.
- **Steps:** open /idees/, type « mozabite », and see 0. Then open n° 9: its « Langues en jeu » shows « mozabite ».
- **Where:** the catalogue's `data-texte` index, which lacks the language display labels. « tamazight » itself works (31).

**Decision taken:** the 28 external links on /methode/ are the research report's own sources (repositories consulted and the legal texts behind D10, D11 and D15). I counted them as « source links » under the brief's rule, not as links leaving the site wrongly.
