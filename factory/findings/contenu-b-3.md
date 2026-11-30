# Findings: contenu (share B), round 3, on commit b67c923

I started a new instance, `tcb3`, with `factory/tools/instance.sh start --commit b67c923`. I fetched all 100 idea pages, `/idees/` and `/methode/`, and compared the text with what I captured in round 2 at fce6402. Eight ideas changed:
- n° 76 (title, résumé, source, angle);
- n° 56 and n° 94 (technology detail);
- n° 8, 25, 64, 65 and 66, where platform marks were added under the rule now written in `/methode/` §6: « Une plateforme d'où le corpus est tiré porte toujours sa marque ».

I took 390 px screenshots of n° 76, 56 and 94. None had horizontal overflow, console errors or failed requests. Evidence is in the `contenu-b-r3-*` files under `factory/evidence/R4/`, `R5/` and `R2c/`.

## Verified
- **R4 (n° 76, originality against the BBA 2025 mémoire, arrêté 1082 art. 5):**
  - **The source now cited:** « La rétroaction corrective à l'écrit dans l'enseignement/apprentissage du FLE : cas des apprenants de 3e année secondaire », Djamel Abdenacer Ben Herira, Sami Adjil, Abdelhalim Benkhrefallah, Université Mohamed El Bachir El Ibrahimi de Bordj Bou Arréridj, 2025, mémoire de master.
  - **The link:** I checked it myself. `https://dspace.univ-bba.dz/items/cd1ad11a-5dd7-483a-a554-396c81e7bc70` returns HTTP 200. The DSpace API record of that item gives the same title, the three authors, `dc.date.issued` 2025, handle 123456789/786, and BBA as publisher.
  - **The résumé** names the BBA mémoire.
  - **The angle** is stated against it: « Restent ouverts la rétroaction produite par une IA générative, son analyse proprement linguistique (métalangage, modalisation, erreurs relevées ou manquées) et le cycle moyen ; les commentaires des enseignants n'y servent que de point de comparaison ».
  - **The new title and question** match that angle. They are centred on the feedback of a large language model on 4e AM writing.
  - **Judgement:** the object is AI-produced feedback, not teacher feedback. The population is 4e AM, not 3e AS. The method is a linguistic analysis (Ellis; Lyster and Ranta; metalanguage; modalisation). A jury comparing it with the 2025 title would see a different subject. It passes the art. 5 check, and the student is warned of the local precedent. Evidence: `factory/evidence/R4/contenu-b-r3-idee-76.png`, `.txt`.
- **n° 56 and n° 94 roles:** each page now shows the tool explicitly inside its single « Application » entry.
  - n° 56: « Outil d'analyse : le concordancier AntConc extrait et compte les formes hybrides ».
  - n° 94: « Outil d'analyse : un étiqueteur morphosyntaxique automatique (logiciel) aide à repérer les constructions, vérifiées ensuite à la main ».

  The type is right under D17 (software = application) and the tool's role is now stated. The fixer says the validator allows one entry per type, which is why there is no second entry. Evidence: `factory/evidence/R5/contenu-b-r3-idee-56.*`, `contenu-b-r3-idee-94.*`.
- **`/methode/` statistics:** every figure matches my own count of the site at b67c923.
  - Totals: 67 existants and 33 nouveaux; 93 ideas with technology (IA 42, application 46, site web 55); 6 startup ideas (54, 55, 58, 80, 81, 88).
  - Roles: objet 77, outil 29, livrable 10.
  - Sources by country: Algérie 45 (7 from BBA), France 6, Maroc 6, Belgique 5, Canada 3, France-Tunisie 1, Suisse 1. By type: 40 master's, 22 theses, 5 others.
  - Languages: 100 / 78 / 49 / 29 / 19 / 1.
  - The per-sub-field table (17, 14, 10, 12, 10, 10, 9, 10, 8, with existants, nouveaux and technology for each) also matches.

  Evidence: `factory/evidence/R2c/contenu-b-r3-methode.txt`.

## Failed
None.

## Could not be exercised here
None.

## Also noticed
- **n° 65 lost its « livrable » role.** Its « Site web, livrable du mémoire » entry was merged into a « Site web, objet d'étude » entry, which ends « … mis en ligne avec le mémoire (livrable) ». This is the same one-entry-per-type constraint as n° 56 and 94. The deliverable is still stated in the text, and `/methode/` counts 10 deliverables, which matches the role labels. It does not affect any filter, because the filters work by type, not role.
