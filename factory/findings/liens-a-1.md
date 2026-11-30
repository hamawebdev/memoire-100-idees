# Findings: link verification share A (existant n° 1–50), round 1, on commit 5b15925

Tester: liens-a. Data: `git show 5b15925:src/data/ideas.json`, 100 records; my share is the 35 `existant` ideas with num ≤ 50:
1 2 3 4 5 6 7 8 9 12 14 15 16 17 18 19 22 25 27 28 30 31 32 36 37 38 39 40 42 43 46 47 48 49 50.
Site instance: `instance.sh start --commit 5b15925 --name liens-a` (port 41241), now stopped.
Evidence: `factory/evidence/R3c/<num>.txt` for each of the 35, plus `liens-a-*.png` screenshots in the same folder.

Method, per idea: (1) a plain fetch of `source.url` (curl, browser UA) and the page's `citation_*` / `DC.*` / `<title>` metadata; (2) for DSpace 7 pages, the repository REST API (`/server/api/core/items/<uuid>` or `/server/api/pid/find?id=hdl:…`) and a headless Chrome render (`shot.mjs --text`, 8 s wait); (3) for HAL/DUMAS, the HAL API, and Chrome; (4) a PDF cover read (`pdftotext`) where names or title differed (32, 40, 43); (5) the type checked against the repository's owning collection (master / magister / doctorat). On the site: every one of the 35 `/idees/<num>/` pages served by the instance has exactly one `<a>` whose href equals `source.url`, with `target="_blank" rel="noopener"`, and the page shows the source's title, author, institution and year with the « Travail existant » badge. For 12 of them (1 2 5 8 14 16 22 27 30 40 43 50) I clicked « Ouvrir le travail (nouvel onglet) » in Chrome: each time a new tab opened on the work's page and the site tab stayed on the idea.

## Verified

### R3c: every existing work in my share has a link that opens the work named (35/35)
Opened directly and matched (title, author, institution, year) from the page as served (25):
- 1: Batna 2 DSpace, « Pour une approche linguistique de l'écrit des affiches et des enseignes publicitaires dans un milieu urbain », AISSAOUI Abdelhafid, Doctorat 2018. Clicked from the site.
- 4: Tlemcen, « Alternance codique chez les créateurs de contenu algériens sur Tiktok : Étude sociolinguistique », Houalef Fatima Zohra, 2025, collection « Master en Français ».
- 7: BBA, « L'usage de l'anglais, comme langue médiatrice… Cas de 2AM Etablissement Abdallah Abdeslam, BBA », Hamoudi, Bouarif, Belmiloud, 2023, master collection.
- 8: Bouira JSPUI, « Le statut des langues étrangères… crèche à BOUIRA », Demmouche and Nessah, 2016. Clicked from the site.
- 9: Tlemcen, « L'usage des langues par les enfants autistes… », Ghanama Wided Soumia, 2025, master.
- 12: Batna 2, « LA LANGUE KABYLE FACE A LA LANGUE FRANÇAISE… Magister thesis (2012) », Ait Mohand Said Thiziri. The repository deposit date is 2017; the title string says 2012, as the site does.
- 14: Biskra, « L'insécurité linguistique… Cas de « Messenger » », Sabrina Mehamdia, 2022, Master. Clicked from the site.
- 17: Toubkal, « La représentation du darija dans le discours linguistique marocain », Boukhari Anas, 2020, FLSH Dhar El Mehraz Fès.
- 18: Ouargla, « La réception de la substitution du français par l'anglais à l'université… », BECHENEB Laila, 2020.
- 19: Toubkal, « Le discours sur la darija dans la presse marocaine francophone… », Mohammed El-Idrissi, 2023, FLSH Dhar El Mahraz.
- 25: Bouira, « Analyser des stratégies argumentatives dans le discours publicitaire… », Bachir Bey Kamelia, 2022.
- 27: UNIGE, « Unmasking French-language masculinist discourse… TikTok », Thaçi Nora, Université de Genève, Master, 2025. Clicked from the site.
- 28: Bouira, « Analyse du discours verbal violent dans les groupes facebook algériens… », Kebbar and Ziar, 2023.
- 31: Biskra, « L'EXPRESSION DE LA SUBJECTIVITE DANS LE DISCOURS SCIENTIFIQUE Cas des mémoires de magister français », Aouadi Lemya, 2015.
- 36: Bouira, « Analyse des chevauchements et interruptions… « touche pas à mon poste » », Boukrif Lylia, 2022-06.
- 37: Bouira, « Analyse des interactions dans les émissions médicales télévisées : cas de Santé Mag… », Elamouri Hayet, 2023.
- 38: Batna 2, « L'implicite dans les pratiques langagières… « Nass Mlah City » », Chennouf Aicha Lilia, Doctorat 2017.
- 39: Tlemcen, « Stratégies humoristiques et enjeux identitaires sur Instagram… », Merad Boudia Djazila, 2026, master.
- 42: M'Sila, « Analyse sémiotique des affiches publicitaires de la gamme Condor Electronics », Benchikh and Belayali, 2025, Master.
- 43: Biskra, Bourenane Sarra, 2017, magister. **The record title differs from the cited title.** The record says « APPROCHE SÉMIO-PRAGMATIQUE DES AFFICHES PUBLICITAIRES CAS DES OPÉRATEURS… MOBILIS, DJEZZY, NEDJMA », while the site cites « Apport de la sémio-pragmatique dans les affiches publicitaires… ». I downloaded the record's PDF (`BOURENANE_SARRA.pdf`). Its cover reads « APPORT DE LA SÉMIO-PRAGMATIQUE DANS LES AFFICHES PUBLICITAIRES CAS DES OPÉRATEURS DE TÉLÉPHONIE MOBILE EN ALGÉRIE MOBILIS, DJEZZY, NEDJMA », « Magistère », « BOURENANE Sarra », Université Mohamed Khider Biskra, 2016–2017. The site cites the cover exactly, and it is the same work, so I count it as verified. Clicked from the site. See « Also noticed ».
- 46: BBA, « Étude sémio-linguistique des mèmes Internet… Reddit », Semane and Bencherif, 2025, master.
- 47: Biskra, « l'analyse sémiotique des caricatures dans les réseaux sociaux en Algérie cas du Facebook », Zidou Karima, 2022, Master.
- 49: Batna 2, « Pour une analyse linguistique du rôle des smileys… », Dounia Samai, Doctorat 2019.
- 2: BBA, « L'émergence du Bi-plurilinguisme dans l'échanges des étudiants universitaireFLE », Herrache and Maouche, 2025, master. The first fetch got no response. Three later fetches returned 200 with the record, and the record opened in Chrome from the site.
- 6: HAL TEL is behind the anti-bot screen, like 5, 15 and 30 below. HAL API: « Le technolecte des ingénieurs tunisiens sur les réseaux sociaux numériques », Mouna Cherni, THESE, defended 2025-12-18, Orléans with Carthage (Tunisie). Chrome with an ordinary UA rendered the page with this title.

DSpace 7, where the title renders only with JavaScript. Confirmed by the repository REST API **and** by Chrome rendering the page (6):
- 3: Sétif 2, « Le parler des jeunes dans le sétifois », Fetha Maissa Nour El Houda, 2023, collection « Théses doctorat ».
- 16: Tiaret, the handle redirects to /items/5b3c51c6…. « Les pratiques langagières des jeunes utilisateurs à l'ère de l'intelligence artificielle », Ould Amer and Touhami, 2026-06, Master. Clicked from the site.
- 22: Chlef, « ANALYSE DES STRATÉGIES ARGUMENTATIVES DANS LES ÉDITORIAUX… EL WATAN ET DU QUOTIDIEN D'ORAN », SAMADI Ahlem, 2025-02-05, doctoral thesis. The page renders slowly: blank at 7 s in the click walk, complete after 8 s in shot.mjs (screenshot `liens-a-opened-22.png`).
- 32: Sétif 2, « Les formes d'adresse dans les interactions verbales chez les non natifs… Région de Sétif », 2009, magister. The record says « Lahmer, Karima ». The PDF cover says « LAHMAR Karima, Université Ferhat Abbas Sétif, Magistère », which is what the site cites.
- 40: Sétif 2, « Le proverbe algérien d'expression arabe de la région des Aurès : approche sémantico-pragmatique », Doctorat, 2024/2025. The record says « Bendris Imen ». The PDF cover says « Bendris Imene », as the site does. Clicked from the site.
- 48: Tiaret, « L'usage du bilinguisme chez les étudiants Algériens dans les écrits numériques. Cas des mèmes internet », ZEGHLACHE Lina, 2024, collection « Doctorat ».
- 50: UMMTO, « The Visual and Linguistic Representations of Football Tifos: The Case of Algerian Ultras », Namane and Moulai, 2023, English department. Clicked from the site.

HAL / DUMAS. Verified via the HAL API, and also rendered in Chrome with an ordinary desktop user agent (4, counted separately):
- 5: dumas-04172958, Bounouala Wissem, Aix Marseille Université, MEM 2019, title as cited. Clicked from the site.
- 6: tel-05567124, listed above.
- 15: dumas-03516634, « Regards et discours puristes… ludolinguistes en ligne… », Éloïse Warette, Université Grenoble Alpes, MEM 2021.
- 30: dumas-05748724, « Victimes et bourreaux de l'IA… Reddit… (2022-2025) », Tanguy Sourd, Sorbonne Université (CELSA), MEM 2026. Clicked from the site.

What a plain fetch got on HAL: curl received a 200 response whose page was the Anubis challenge « Making sure you're not a bot! » (12 590 B). Headless Chrome with its default UA got « Oh non ! Accès refusé » (`liens-a-hal-headless-5.png`). With an ordinary Chrome desktop UA, after the proof-of-work, all four records rendered with title, author, institution and year (`liens-a-hal-browserUA-5.png`). A real visitor's browser therefore opens them.

### REC1 (my share): no invented references
- All 35 sources in my share lead to the work named (see above).
- Across the whole file, no `existant` lacks a `source.url` and no `nouveau` carries a source.
- None of the 15 `nouveau` ideas numbered 1–50 (10 11 13 20 21 23 24 26 29 33 34 35 41 44 45) cites a specific defended mémoire without a source. The only mention of earlier work is in 23 (« Les mémoires existants portent sur l'ethos des influenceurs ou les pages des collectivités »), which is general and names no work.
- On the site, each of these 15 pages shows « Idée nouvelle », has no source block and has no external link.
- The source types agree with the repositories' collections (master / magister / doctorat) for all 35.

## Failed
None.

## Could not be exercised here
None. The first fetch of n° 2 timed out; it succeeded three times a few minutes later and in Chrome.

## Also noticed
- n° 43: a reader who clicks « Ouvrir le travail » lands on a record titled « APPROCHE SÉMIO-PRAGMATIQUE DES AFFICHES PUBLICITAIRES… ». The site shows the PDF cover title « Apport de la sémio-pragmatique… ». It is the same work, with the same author, year and institution, and the PDF cover matches the site. Still, the idea page could mention the repository's catalogue title so the reader is not confused. This is not a failure of R3c/REC1.
- n° 32 and n° 40: the repository spells the authors « Lahmer » and « Imen », while the PDF covers and the site use « Lahmar » and « Imene ». The site follows the covers, which is correct. No action is needed.
- HAL/DUMAS links (5, 6, 15, 30) open behind an Anubis proof-of-work screen that takes a few seconds in an ordinary browser. It blocks automated or headless clients outright. The owner's browser will pass it.
- The DSpace 7 pages at Chlef (22) and Tiaret (16, 48) take more than 7 s to render the record. The reader sees a blank page for a few seconds before the title appears.
