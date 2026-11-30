# Findings: link verification (share B: existant ideas num 51–100), round 1, on commit 5b15925

Rows: R3c, REC1. Share: the 34 `existant` ideas with num 51–100 in `src/data/ideas.json` at 5b15925
(53 54 55 56 60 61 62 63 64 65 66 69 70 71 72 74 75 76 77 78 80 85 86 87 88 89 90 91 92 94 95 96 98 100).

How each link was checked (2026-11-30):
1. Plain fetch of `source.url` with `curl -sL` and a desktop Chrome user agent; the title/author/date/publisher metadata the page served was extracted (DSpace `citation_*` / `DC.*` meta tags and `<title>`).
2. JS-only DSpace 7 pages (Tiaret, Sétif 2) were confirmed through the REST API (`/server/api/pid/find?id=hdl:…`, `/server/api/core/items/<uuid>`) **and** by loading the page in headless Chrome (`factory/tools/shot.mjs --text`), which rendered title, authors, date, publisher and collection.
3. DUMAS / theses.hal.science: plain fetch returns the Anubis page « Making sure you're not a bot! » (headless Chrome with its default UA gets « Oh non ! Accès refusé »). Confirmed via the HAL API (`halId_s`) **and**, in addition, by opening the page in headless Chrome with a normal desktop Chrome user agent, which passes the challenge and shows the record (title, author, year, affiliation).
4. Site side: instance `liensb1` from commit 5b15925. For all 34, the served `/idees/<num>/` page has exactly one `a.lien-source` whose href equals `source.url`, with `target="_blank" rel="noopener"` (`factory/evidence/R3c/site/hrefs-51-100.txt`). For 13 spread over the list (53 56 60 63 66 69 72 77 85 88 91 95 100) a real walk in Chrome: catalogue `/idees/index.html` → click the card → idea page → click « Ouvrir le travail (nouvel onglet) » → a new tab opens on the repository record while the idea page stays open (`factory/tmp/verif-liens-b/walk.jsonl`, screenshots `factory/evidence/R3c/site/<num>-idee.png`). Idea pages 77 and 85 at 390 px: no horizontal overflow.

Per-idea evidence: `factory/evidence/R3c/<num>.txt` (site source fields, fetch status and final URL, what the page/API returned, and the site walk where done).

Counts: **34 verified, 0 failed, 0 not exercised.** Of the 34: 5 verified via HAL API (69 76 86 87 88; also seen in a browser), 5 via DSpace 7 REST API + rendered page (60 63 72 92 100), 24 from the page the link serves (64 also via API).

## Verified

R3c: every one of the 34 existant ideas 51–100 has a link on its site page (href = source.url, opens in a new tab), and each link opens the work named — details per idea below.
REC1 (share B): for all 34, title, author, institution and year shown on the site match the repository record; no unconfirmable source found; none of the 16 `nouveau` ideas in 51–100 (51 52 57 58 59 67 68 73 79 81 82 83 84 93 97 99) cites a specific defended work — they only make general statements (« Les mémoires algériens sur l'alternance codique… », « Les travaux algériens sur ce sujet… ») and carry `source: null`.

- 53: toubkal.imist.ma → record « Analyse sémio-pragmatique d'un corpus de contes populaires amazighs … Guerrouane du Sud : Meknès-Maroc », Driss AHAJJI, FLSH Dhar El Mahraz Fès, 2023. Site walk OK.
- 54: archives.univ-biskra.dz → « La néologie journalistique … le cas du quotidien El Watan », BENABID Faïza, Université Mohamed Khider-Biskra, 2022-06, Thesis.
- 55: dspace.univ-batna2.dz (SSR) → « Le français au Maghreb : proposition d'un inventaire de particularités lexicales panmaghrébines », Samir CHELLOUAÏ, University of Batna 2, 2023, collection « Thèse de Doctorat ».
- 56: matheo.uliege.be → « L'oiseau aux mille couleurs … écologie de Twitter », Dubois, Stéphane, Université de Liège, master lang. & lettres fr. & rom., issued 2021. Site walk OK.
- 60: dspace.univ-tiaret.dz (DSpace 7, JS) → API pid/find hdl:123456789/18486 and rendered page: « L'onomastique urbaine de la ville de Tiaret : … résistance toponymique coloniale », BOUFARES Ikram, Université Ibn Khaldoun – Tiaret, 2026-06, collection Master. Site walk OK.
- 61: toubkal.imist.ma → « LA NÉOLOGIE DANS LA LANGUE AMAZIGHE », Hassana BOULAHFA, FLSH Saïs Fès, 2019.
- 62: toubkal.imist.ma → « Figement et défigement linguistiques : Cas de l'arabe marocain dans les médias et le multimédia … », Hassan CHBANI, FLSH Dhar El Mahraz Fès, 2023.
- 63: dspace.univ-setif2.dz (DSpace 7, JS) → API + rendered page: « Etude contrastive d'expressions figées du français et de l'arabe dialectal algérien dans une perspective d'enseignement », Mekhilef, Messeouda, Sétif 2 repository, 2009, collection « Mémoires magister ». Site walk OK.
- 64: dspace.univ-bba.dz (SSR) → « Traduction des documents arabes par les transformes », metaai ilhem / Yahiaoui hadjer, university of bordj bou arreridj, 2025 (also API and browser). First curl attempt failed with a DNS error (exit 6); retried minutes later, 200.
- 65: dspace.univ-ouargla.dz → « Prétraitement automatique des textes écrits dialecte Algérien », KHAZENE Mabrouka / SMAHI Hadje, Kasdi Merbah Ouargla, 2024.
- 66: corpus.ulaval.ca → « Du texto vers la norme : traduire automatiquement le langage SMS », Munger, Jessy, 2021, Université Laval, « Maîtrise en linguistique ». Site walk OK (see note on headless user agent below).
- 69: DUMAS dumas-05176574 — verified via HAL API (title, Marie-Salomé Nsingi Kinkela Butel, Université Grenoble Alpes, 2025, MEM) and in browser with normal UA. Plain fetch: Anubis challenge page. Site walk: link and new tab OK.
- 70: dspace.univ-bouira.dz:8080 → « Alternance codique dans la chanson du rap cas de Raja Meziane », DJELLOUT Ghania / DIKECHE Souhir, جامعة البويرة, 2022-06.
- 71: thesis.dial.uclouvain.be → « Déjouer les détecteurs de textes générés par l'IA : approches et limites », Charlier, Pierre, 2025, EPL, « Master [60] en sciences informatiques ».
- 72: dspace.univ-setif2.dz (DSpace 7, JS) → API + rendered page: « Analyse des marques transcodiques dans l'interlangue des étudiants algériens … Cas des universitaires de Batna », Medjdoub Hynd, Sétif 2, 2025, « Théses doctorat ». Site walk OK.
- 74: dspace.univ-bba.dz → « L'impact du recours à l'intelligence artificielle sur la compétence rédactionnelle … université de BBA », CHAHD CHOUGUI, IKRAM MOUHOUBI, SAADAOUI SOUAD, BBA, 2025, Master.
- 75: matheo.uliege.be → « A critical study of ChatGPT's potential to support (novice) language teachers in the Wallonia-Brussels Federation », Kokkinis, Konstantina, ULiège, 2025.
- 76: DUMAS dumas-01078272 — verified via HAL API (title, Mohamed Mehdi Aoudache, Université Grenoble Alpes / Stendhal Grenoble 3, 2014, MEM) and in browser with normal UA. Plain fetch: Anubis page.
- 77: thesis.dial.uclouvain.be → « LA SIMPLIFICATION DES TEXTES LITTÉRAIRES EN FLE À L'ÈRE DE L'IA … AU BONHEUR DES DAMES », Nguyen, Hanh, 2026, FIAL, « Master [120] en langues et lettres françaises et romanes, orientation FLE ». Site walk OK (headless UA note).
- 78: dspace.univ-bba.dz → « L'influence des applications mobiles Duolingo et Babbel … université de BBA », Benaissa Noureddine, Hammouche Oussama, Messagier Mohamed Yanis, BBA, 2025, Master.
- 80: toubkal.imist.ma → « Le E-Learning au service du FOS et de l'enseignement : Cas du Français Médical », Addad Meriyem, publisher « USMBA, Faculté des Sciences Dhar El Mahraz, Fès », 2021.
- 85: dspace.univ-tlemcen.dz → « Accent en français parlé en Algérie. Etude des pratiques et représentations auprès de jeunes filles et garçons témouchentois », MENGOUCHI Sihem, University of Tlemcen, 2026-02-25, « Doctorat en Français ». Site walk OK.
- 86: DUMAS dumas-03170291 — verified via HAL API (title, Sylvain Coulange, UGA, 2019, MEM) and in browser with normal UA. Plain fetch: Anubis page.
- 87: DUMAS dumas-01647051 — verified via HAL API (title, Cécile de Vos, UGA, 2017, MEM) and in browser with normal UA. Plain fetch: Anubis page.
- 88: theses.hal.science tel-02149376 — verified via HAL API (title, Zeineb Ammar, 2018, THESE, authorityInstitution « Université Sorbonne Paris Cité », NNT 2018USPCA110) and in browser with normal UA (« Thèse Année : 2018 », title, Zeineb Ammar). Site walk: link and new tab OK.
- 89: dspace.univ-bouira.dz:8080 → « Code-Switching Tamazight- Arabe- Français en Reconnaissance Vocale », TiTOUH Hillal, AKLI MOHAND OULHADJ UNIVERSITY - BOUIRA, 2025.
- 90: thesis.dial.uclouvain.be → « Impact de la voix de synthèse … vidéos éducatives YouTube », Azzouz, Anass, 2024, ESPO, « Master [120] en sciences et technologies de l'information et de la communication ».
- 91: archives.univ-biskra.dz → « INTEGRATION PHONOLOGIQUE ET MORPHOLOGIQUE DES EMPRUNTS AU FRANÇAIS EN ARABE DIALECTAL ALGERIEN (région des Ziban) », Yaâkoub MOUMNI, 2019, Thesis (Biskra repository). Site walk OK.
- 92: dspace.univ-setif2.dz (DSpace 7, JS) → API + rendered page: « Le parler de Jijel. Approche lexico-morphophonétique », Kimouche Abdelkader, Sétif 2, 2026, « Théses doctorat ».
- 94: dspace.univ-tlemcen.dz → « L'émergence de l'oralité dans les commentaires publiés sur TikTok. Etude quantitative et qualitative », Djerdi Nour El Kouloub / Chenika Inesse, University of Tlemcen, 2024-01-21, « Master en Français ».
- 95: umontreal.scholaris.ca → « La réalisation de la particule négative NE en français montréalais … de 1971 à 2012 », Zhi, Yisheng, 2025-09, Département de linguistique et de traduction, Thèses et mémoires. Site walk OK.
- 96: umontreal.scholaris.ca → « Ben fin, très drôle, vraiment cool : analyse variationniste … 2000 à 2020 », Vargas Alvarez, María José, 2024-12, Université de Montréal, linguistique.
- 98: dspace.univ-ouargla.dz → « Syntaxe des titres journalistiques. Cas du quotidien algérien francophone » + alternative « « Liberté » (2021-2022) », Boukadir Leyla / Baba Aicha, Kasdi Merbah Ouargla, 2022.
- 100: dspace.univ-setif2.dz (DSpace 7, JS) → API + rendered page: « La féminisation linguistique Etude contrastive de l'arbre et du français » [sic], Oumaima Ben daamouche, Sétif 2, 2024, « Théses doctorat »; the abstract on the same page is about French and Arabic. Site walk OK.

## Failed

None.

## Could not be exercised here

None.

## Also noticed

- Small, acceptable differences between the site and the repository (not failures; the record is clearly the work named):
  - 100: the repository title has a typo, « de l'arbre et du français »; the site shows « de l'arabe et du français », and the abstract confirms Arabic. Author spelled « Ben daamouche » there, « Bendaamouche » on the site.
  - 76: defended in 2014, when the institution was Université Stendhal – Grenoble 3 (UGA dates from 2016). HAL lists both, with UGA first. The site says « Université Grenoble Alpes ».
  - 88: the HAL page shows the lab (LPP UMR 7018); the degree-granting institution in HAL (`authorityInstitution_s`, citation, NNT) is Université Sorbonne Paris Cité, which is what the site shows.
- For other testers: the corpus.ulaval.ca (Laval, « Request Rejected »), thesis.dial.uclouvain.be (« The URL you requested has been blocked ») and HAL/DUMAS (« Oh non ! Accès refusé ») firewalls reject Chrome's default *HeadlessChrome* user agent. So `factory/tools/shot.mjs` shows block pages for links 66, 71, 77 and 90 and for all HAL links. The same URLs open the right record with a normal desktop Chrome user agent (checked in Playwright) and with curl. A real visitor's browser is not affected. These block pages are not broken links.
- dspace.univ-bba.dz failed one DNS lookup (curl exit 6) and later timed out once on a screenshot in Chrome. Both retries succeeded. The host is slow at times.
