# rech-france: notes

## Done
- factory/work/candidates/rech-france.json: 23 candidates, all `existant`, all sources confirmed (19 DUMAS master's mémoires, 4 theses.fr theses). Valid JSON, C1 shape checked by build script (enums, slug, question ends "?", résumé 60-150 words, 3-6 mots-clés).
- research/rech-france.md (French): sources, method of verification, volume seen, 10+ trends, what failed.
- Independent re-check on the final file with fresh requests: 23/23 title+author+year match (DUMAS via HAL API, theses.fr via page + API).
- Commits: 7203f55 (7), 0b387b0 (14), 2bd69f1 (23), final commit with research note.

## Spread
sociolinguistique 5, analyse-du-discours 3, linguistique-de-corpus-tal 5, didactique 2, semiotique 2, phonetique 2, lexicologie 2, pragmatique 1, syntaxe-semantique 1.
Technology in 23/23; tamazight in 10; arabe-algerien in 19; french in all.

## Decisions
- DUMAS / hal.science pages and PDFs serve an anti-bot challenge to curl and headless Chrome ("Access Denied"). I did not try to defeat it. DUMAS records are confirmed through HAL's official search API, whose uri_s is the URL given; preuve says so. A human browser opens these pages. verif-liens will hit the same wall: it should use the API or a normal (headed) browser.
- Theses (type "these") included alongside master's mémoires: French work on Algerian French is mostly at doctoral level on theses.fr, and theses.fr pages load and could be read directly.
- Every idea transposes a France-defended work to a terrain reachable from Bordj Bou Arréridj (online Algerian corpora, the university itself, local schools/city) with the open angle stated from the record's title/abstract/keywords only (full texts not read: DUMAS PDFs blocked, several theses not online).
- Build helpers (factory/tmp/rech-france/build.py, ideas_fr.py, api-*.json, these-*) are in factory/tmp, which is gitignored, so not committed; the candidates JSON is the artifact.

## Not done
- Separate university repositories not searched (their master's mémoires are on DUMAS).
- No startup marking (left to curator per plan).
