# Report: 100 mémoire ideas, Master 2 French linguistics (Univ. Bordj Bou Arréridj)

**The site:** https://hamawebdev.github.io/memoire-100-idees/
**Source code:** https://github.com/hamawebdev/memoire-100-idees
**To run it locally:** `npm install && npm start`, or `npm run build` and then open `dist/index.html` (see README.md).

Run on 2026-11-30, about 17:05 to 21:20. 22 agents took part, at most 10 at once. Two network outages stopped every agent; each was resumed from its notes and commits. No requirement was dropped and nothing is left failing.

## Results

- **Ideas:** exactly 100, with 100 distinct titles, 1 to 100.
- **Existing works and new ideas:** 67 existing works and 33 new ideas.
- **Links:** 67 of 67 source links confirmed, 0 unconfirmed.
- **Technology:** 93 of 100 involve AI, an app or a website.
  - By type: AI 42, app 46, website 55.
  - By role: object of study 100, analysis tool 33, deliverable 10.
- **Startup:** 6 ideas qualify under the startup rule (n° 54, 55, 58, 80, 81, 88).
- **Sub-fields:**

  | Sub-field | Ideas |
  |---|---|
  | sociolinguistique | 17 |
  | analyse du discours | 14 |
  | sémiotique | 12 |
  | pragmatique | 10 |
  | lexicologie | 10 |
  | corpus/TAL | 10 |
  | phonétique | 10 |
  | didactique | 9 |
  | syntaxe-sémantique | 8 |

- **Languages:** French 100, darija 78, standard Arabic 49, Tamazight 29, English 19.
- **Where the 67 existing works come from:**

  | Country | Works |
  |---|---|
  | Algeria (Bordj Bou Arréridj itself: 7) | 45 |
  | Morocco | 6 |
  | France | 6 |
  | Belgium | 5 |
  | Québec | 3 |
  | Switzerland | 1 |
  | France–Tunisia (cotutelle) | 1 |

  By type: 40 master's mémoires, 22 doctoral theses, 5 other (magister, ENS).

## Each requirement and its evidence

Every check below was made by agents who had not built the thing they checked. Findings are in `factory/findings/`, evidence in `factory/evidence/`, and every row is in `factory/ledger.json`.

1. **100 ideas you can really choose from: met.**
   - The site shows 100 distinct ideas, each with its sub-field. Two independent walks counted this on the running site, and a third on the published site (`final-site-1/2`, `live-1`).
   - Content testers compared every pair. They found two near-duplicate pairs, which were replaced (`contenu-a-1`, then `contenu-a-2`).
   - They judged all 100 to be French-linguistics mémoires at M2 level. Two didactics ideas were rewritten to add a linguistic angle (`contenu-b-1`, then `contenu-b-2`).
2. **Researched from real final-year projects: met.**
   - Five regional research agents searched Algeria (East including Bordj Bou Arréridj; Centre, West and South), the Maghreb (Morocco, Tunisia, Lebanon, Mauritania), France, and the rest of the French-speaking world (Belgium, Switzerland, Québec, Cameroon, Senegal).
   - A sixth agent researched the Algerian rules.
   - The **Méthode** page tabulates countries × kinds of sources: institutional DSpace repositories, national thesis catalogues (Toubkal, theses.fr), open archives (HAL, DUMAS), and university mémoire repositories (MatheO, DIAL, Papyrus, CorpusUL, DICAMES, UNIGE). It also lists the repositories that would not load. A tester checked this page against the site (`contenu-b-2/-3`).
3. **Existing work or new idea, clearly labelled: met.**
   - Every fiche says « Travail existant » or « Idée nouvelle ». Each existing work shows its title, author, institution, year, type, a link that opens in a new tab, and « l'angle resté ouvert ».
   - Two independent link checkers opened all 69 links of the first selection, then the one changed source: every link opens the work named (`liens-a-1`, `liens-b-1`, `liens-b-2`).
   - On the published site, 56 of the 67 links were clicked and seen opening the named work (`live-1`).
4. **Fits Algerian university education: met.**
   - The rules research (`research/cadre-algerien.md`, shown on /methode/) covers:
     - the LMD master's mémoire (arrêté 362/2014, décret 22-208);
     - the originality rules: arrêté 1082 of 2020, which replaced 933. Topics are checked against titles already defended;
     - the startup rule: arrêtés 1275 (2022) and 008 (2025);
     - the languages in contact and the fieldwork open to a student in Bordj Bou Arréridj.
   - The curator compared every idea with the 369 master's titles already defended at Bordj Bou Arréridj, and dropped one repeat.
   - Testers judged each idea's method, its corpus, how reachable its field is from Bordj Bou Arréridj, and whether its originality angle holds:
     - n° 88 was moved to 4e année primaire, where French starts from 2026-27;
     - n° 76 now names the 2025 BBA mémoire it overlapped and states its angle against it.
5. **Modern, with AI, an app or a website: met.**
   - 93 of 100 ideas involve at least one (a clear majority; the target was 70). Each fiche shows the type (IA, Application, Site web) and its role (objet d'étude, outil d'analyse, livrable).
   - The labelling follows one rule for all 100 (D17). Testers checked that it is consistent across the filters (`contenu-a-3`).
6. **An Astro site that organises the 100: met.**
   - The site is a static Astro build of 106 pages, with no account and nothing to administer.
   - It browses by sub-field (the catalogue filter and the Sous-domaines page), by existing work versus new idea, and by AI / app / website / none / startup.
   - Search ignores case and accents, and covers every text shown on a fiche.
   - Each idea can be read in full on its own page.
   - Walked at 1280 px and 390 px, through `npm start`, from disk, and on the published site (`site-1/2`, `final-site-1/2/3`, `live-1`).

**Recommendations, all kept:**
- **No invented references:** a source is kept only if its link was opened and matched. An unconfirmed source turns the idea into a new idea.
- **Open angle:** given for every existing work.
- **French throughout:** titles and research questions are worded as for a cover page, and the site is in French.
- **Spread:** across the sub-fields and across French, standard Arabic, darija and Tamazight.
- **Startup:** the rule was confirmed, so the qualifying ideas are marked.

## Links

- **Confirmed: 67 of 67.** Each was confirmed on title, author, institution and year by a checker who did not do the research.
- **Seen opening in the browser on the published site:** 56.
- **Blocked by anti-robot protection in an automated browser:** 11. Your ordinary browser should open them.
  - 7 on HAL and DUMAS, confirmed through the official HAL API (D9).
  - 4 on UCLouvain and ULaval, confirmed with a plain web request.
- **Could not be confirmed:** none. Candidates whose source could not be confirmed were dropped before selection; for example, one Biskra mémoire had no readable cover page.

## What was walked in the running site, and what could not be

- **Walked:**
  - home, catalogue (each filter, combinations, search, deep links, the Back button), all 100 fiches, Sous-domaines, Méthode, Décisions, and the French 404 page;
  - at 1280 px and 390 px, with JavaScript off, through `npm start`, from `dist/index.html`, and on the published GitHub Pages site.
- **Not walked:**
  - **A real phone, Firefox, Safari, Windows:** only Chrome was available. The phone check was done at 390 px in Chrome with touch.
  - **The 11 blocked source pages:** they could not be displayed in the automated browser. They were confirmed by API or plain request instead.

## Decisions

All of them, with reasons and what was set aside, are in French on the site's **Décisions** page (`factory/DECISIONS.md`):

| | Decision | Chosen over |
|---|---|---|
| D1 | Site and ideas in French; internal files in English | A bilingual site |
| D2 | Static Astro site that also opens from disk | A database or CMS; an external search engine |
| D3 | An existing-work idea's title is the new mémoire to write | Reusing the defended title |
| D4 | Only final-year works count as sources | Journal articles |
| D5 | An unconfirmed source makes the idea a new idea | Keeping unverified references |
| D6 | Nine sub-fields, at least 5 ideas each | Adding translation studies or literature |
| D7 | "Clear majority" means at least 70 | A bare majority of 51 |
| D8 | Team split by region, plus a curator | One agent doing everything; a separate code integrator |
| D9 | HAL/DUMAS links confirmed through the HAL API | Dropping French mémoires; accepting them unchecked |
| D10, D15 | Startup badge only for real products (6 ideas) | Marking every idea with technology |
| D11 | Originality rules from arrêté 1082 | Arrêté 933, which is repealed |
| D12 | Didactics at most 12, always with a linguistic angle | Didactics in proportion to the repositories, where it is about 80% |
| D13 | 67 existing works | Capping at 55 |
| D14 | Duplicate tie-break: BBA, then East, then Algeria, then abroad, then new | — |
| D16 | Fieldwork reachable from BBA | Distant fields such as the M'zab |
| D17 | One rule for marking platforms as app or website | Ad-hoc labels |
| D18 | Public repo, built site on GitHub Pages | A private repo; building with GitHub Actions |
| D19 | « chaoui » or « kabyle » finds only ideas that name it | Returning all 29 Tamazight ideas |

## Not done, and why

- **Some repositories were unreachable from here and were not searched:**
  - **Algeria:** Béjaïa, Jijel, Constantine 1, Guelma, Annaba, Skikda, Khenchela, Mila, Oum El Bouaghi, Mostaganem, Oran 2, Djelfa, Médéa, Adrar, El Oued, Ghardaïa, Sidi Bel Abbès.
  - **Tizi Ouzou:** its older dl.ummto.dz library; the dspace.ummto.dz repository did answer.
  - **Elsewhere:** theses.ma and the Tunisian, Lebanese and Mauritanian university sites; Dakar (UCAD); Neuchâtel and Lausanne.
  - Tunisia, Lebanon, Mauritania and Cameroon were searched, but only one of their works reached the final 100 (a France–Tunisia cotutelle). Their master's mémoires are mostly not online.
- **Facts the rules research could not confirm (each flagged in `cadre-algerien.md`):**
  - the official text of arrêté 1275 itself (the 2025 arrêté 008 that amends it was read);
  - any national plagiarism threshold;
  - the course specification of BBA's linguistics master;
  - Chaoui-speaking communities in the wilaya.
- **Search behaviour:** search requires every word of a query, not the exact phrase. It ignores accents, so « mème » also finds « même ».
- **What the public repository contains:** your original request (university and speciality) and the team's working files. Your email is not in it, because commits use GitHub's anonymous address.
