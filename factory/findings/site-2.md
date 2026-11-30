# Findings: site, round 2, on commit f180fa9 (regression also on 2dff92d)

Instances: `ts2` started from 2dff92d and used for the regression walk, then stopped. `ts3` started from f180fa9 (search code 72869d3) and used for the R6d walk and every re-check. Both still use the 6-record seed. I walked over HTTP and file://, at 390 px (touch) and 1280 px.

For the search walk, each result was compared with an expected list. The expected lists come from an independent Python matcher I wrote over the seed (`factory/evidence/round2/oracle.py`). The steps are in `factory/evidence/round2/steps.txt`.

## Verified
R6d: Search now finds the right ideas, from the catalogue field (live and with Enter), from the home search box, and from the mot-clé link « IA » on fiche 2. The same 67 checks were run over HTTP at 390 px and over file:// at 390 px and 1280 px, all matching (`factory/evidence/round2/search-*/walk.log`):
- **Short words:** « IA », « ia », « Ia » and « Intelligence artificielle » → n° 1 and 2 only (`q-IA.png`). « FLE » / « fle » → 2. « TAL » → 0 (no corpus/TAL idea in the seed). « web » → 2, 3. « app » → 0, because a 3-letter word must match a whole word.
- **Prefixes and inside words:** « socio » / « SOCIO » → 1. « linguistique » → 1 (Sociolinguistique) and 4 (paysage linguistique). « néolog » / « NEOLOG » → 3. « kabyl » → 6. « ales » → 2, 4, 6.
- **Technology and sous-domaine words:** « application » → 1, 5, 6. « site web » → 2, 3. « didactique », « sémiotique » / « Semiotique », « pragmatique », « Phonétique » / « PHONETIQUE » / « phonetique » each give their idea.
- **Accents and capitals:** with and without accents, in capitals, and with both apostrophe types (« l’alternance », « l'alternance »).
- **Several words:** order does not matter (« alternance codique » = « codique alternance »), « darija tiktok », « Bordj Bou Arréridj », « Auteur Exemple ».
- **Nothing found:** « zzzz » and « nasales zzzz » give « 0 idée(s) sur 6 » with « Aucune idée ne correspond à ces critères. Tout afficher ».
- **Search combined with filters:** IA + existant → 1. IA + nouveau → 2. FLE + existant → 0. socio + Phonétique → 0. application + tech IA → 1. linguistique + nouveau + sans technologie → 4. IA + startup → 2. web + Lexicologie → 3. Phonétique + application + existant → 6. TAL + Linguistique de corpus → 0.
- **Addresses and Back:** links with a search in the address, reloading, and Back from a fiche all restore the search.
- **On the candidate data:** run over the 200 candidate records now in `factory/work/candidates/`, my matcher gives « IA » → 94 while 92 are tagged IA. In round 1 a search for « IA » returned almost every idea; now it returns roughly the AI ideas.

R6a, R6b, R6c: No regression, on 2dff92d and on f180fa9, over HTTP and file://:
- by sous-domaine: socio → 1, phonétique → 6, pragmatique → 5;
- by statut: existant → 1, 3, 6; nouveau → 2, 4, 5;
- by technology: IA → 1, 2; application → 1, 5, 6; site web → 2, 3; sans technologie → 4; startup → 2.

These come from the home links, the selects and the Sous-domaines page. The fiches, prev/next, the source link opening a new tab and the navigation also behave as in round 1. There is no horizontal overflow at 390 px and no console problems.

The round-1 « also noticed » items are fixed:
- **French 404:** an unknown address under the run server and under `astro preview` (`npm start`) shows « Page introuvable » (`lang="fr"`). Its links (catalogue, sous-domaines, accueil) work even from nested addresses such as `/idees/999/` and `/a/b/c.html`.
- **390 px, home:** the search hint is no longer cut off. The field reads « ex. darija, IA, Praat… », with the full list as help text below it (`factory/evidence/round2/home-390.png`).
- **390 px, Sous-domaines:** the « · » now stays at the end of its line (`factory/evidence/round2/sd-390.png`).
- **README:** it explains that the preview keeps running in the background and gives `npx astro preview stop`. I ran that command and it stopped the server.

## Failed
None.

## Could not be exercised here
None. The source links are still example.org placeholders in the seed, so whether each link opens the real work is left for the last pass with the real 100.

## Also noticed
- A search made only of « œ » shows all ideas. The search splits words on any character other than a–z and 0–9, and « œ » is not reduced to « oe », so the query becomes empty. A word containing it, such as « œuvre », is searched as « uvre », which still finds « œuvre », but « oeuvre » typed with « oe » would not find « œuvre ». This is minor and only matters if the real ideas use œ.
- « startup » typed as a search finds nothing, because the startup label is not searchable. The « Projet startup seulement » filter covers this, so I do not count it as a failure.
- Back after changing filters still goes to the page before the catalogue, not to the previous filter. This is unchanged from round 1 and was judged acceptable then.

## Fixer round 2

### Search: « œ » / « æ » ligatures. Fixed (commit bf45a87)
- Cause: the search split words on any character outside a–z and 0–9, and NFD normalisation does not decompose « œ » or « æ ». So « œ » alone became an empty query, and « oeuvre » did not find « œuvre ».
- Fix: `normaliser()` in `src/lib/labels.mjs` (used to build the index) and `mots()` in the catalogue script (used on the query) both turn « œ » into « oe » and « æ » into « ae ».
- Test (`tests/site.test.mjs`): `mots('Œuvre cœur Æ')` must give `oeuvre coeur ae`. « œ » alone must give only the ideas containing the word « œ » (the phoneme /œ/). « oeuvre »/« œuvre », « coeur »/« cœur » and « OEUVRE »/« ŒUVRE » must give the same count. These were checked against the build before the fix, with the current 100-idea data: « œ » gave 100 instead of 2, « oeuvre » gave 0 against 4 for « œuvre », and « coeur » gave 0 against 1.
- After the fix: « œ » gives 2, « oeuvre » and « œuvre » give 2 each, and « coeur » and « cœur » give 1 each.

### Search: « startup » found nothing. Fixed (commit bf45a87)
- Cause: the « Projet startup » label was not in the searchable text.
- Fix: an idea with a non-null `startup` gets « Projet startup start-up » added to its index, so « startup », « start-up » and « projet startup » all find it.
- Test: typing « startup » must show every idea marked startup. Before the fix it found 0 of 7; after, it finds 7 of 7.

Full suite on the fixed build with the current working-tree data (100 ideas, 105 pages): 4324 checks, 0 failures, over HTTP and file://. `src/data/ideas.json` was not touched.
