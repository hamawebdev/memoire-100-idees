# Findings: link verification (share B), round 2, on commit b67c923

Re-check of idea 76 only. Its source changed from DUMAS dumas-01078272 to a BBA 2025 master's dissertation (handle 123456789/786). Ran the same steps as in round 1 (`factory/findings/liens-b-1.md`): opened the URL, compared title, author, institution and year, confirmed through the DSpace 7 API and a Chrome render, and checked the site's href and new tab on an instance built from b67c923.

Counts: **1 verified, 0 failed, 0 not exercised.**

## Verified

76: https://dspace.univ-bba.dz/items/cd1ad11a-5dd7-483a-a554-396c81e7bc70 opens the work named.
- **Plain fetch** (curl, browser UA): 200. The server-side-rendered page carries `citation_title`, `citation_author` and `citation_publication_date` 2025.
- **DSpace 7 REST API**: `pid/find?id=hdl:123456789/786` leads to item cd1ad11a-… with:
  - dc.title « LARETROACTIONCORRECTIVEAL'ECRIT DANSL'ENSEIGNEMENT/APPRENTISSAGEDU FLE : CAS DES APPRENANTS DU 3ANNEE SECONDAIRE » (the repository dropped the spaces; same title as the site's)
  - dc.contributor.author « Ben herira Djamel Abdenacer  Adjil Sami  Benkhrefallah Abdelhalim »
  - dc.date.issued 2025
  - dc.publisher « جامعة محمد البشير الابراهمي برج يوعريريج » (Université Mohamed El Bachir El Ibrahimi de Bordj Bou Arréridj)
  - dc.type Thesis
  - owning collection « قسم الادب واللغات الاجنبية مذكرات الماستر » (master's dissertations)
- **Page rendered in headless Chrome**: same title, the same three authors, Date 2025, the same publisher, Faculté des lettres et des langues. The PDF is named « La rétroaction corrective à l'écrit dans l'enseignement-apprentissage du FLE ( cas des apprenants du 3AS) ». The abstract is on written corrective feedback in FLE at secondary level.
- **Site (instance liensb2 @b67c923)**: I went from the catalogue to card 76, which opens /idees/76/index.html.
  - It has one `a.lien-source` whose href equals `source.url`, with `target="_blank" rel="noopener"` and the text « Ouvrir le travail (nouvel onglet) ».
  - The source block shows the same title, authors, institution, 2025 and « Mémoire de master ».
  - Clicking the link opened a new tab on the record above (tab title = the repository title), and the idea page stayed open.
  - At 390 px there is no horizontal overflow.
- **Evidence**: `factory/evidence/R3c/76.txt` (round 1's version is in commit 0b23b49) and `factory/evidence/R3c/round2-b/` (76-idee.png, 76-idee-390.png, 76-source-page.png).

## Failed

None.

## Could not be exercised here

None.

## Also noticed

Nothing new. The site title says « de 3e année secondaire » where the repository says « du 3 année secondaire ». The site has only fixed the repository's spacing and typo, and it is clearly the same work.
