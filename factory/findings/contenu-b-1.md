# Findings: contenu (share B), round 1, on commit 5b15925

Instance `tcb1` started with `factory/tools/instance.sh start --commit 5b15925`. I read every page as text: `/idees/1/` to `/idees/100/`, `/idees/`, `/sous-domaines/`, `/methode/`. Screenshots were taken through `shot.mjs` and opened. I read ideas 51 to 100 in full, as a student at BBA choosing a topic and as the jury. For ideas 1 to 50 I read the title, the question, the corpus and the technology block, which is what the cross-cutting rows need. I counted every statistic myself from what the site shows (`factory/evidence/R1c/contenu-b-tableau-100-idees.tsv`). I checked originality for ideas 51 to 100 against the BBA DSpace search API myself.

## Verified
- **R2c:** `/methode/` has a « Pays et sources couverts » table. It gives the kind of source for each country and the repositories queried: Algérie (Est and Centre/Ouest/Sud), Maroc, Tunisie/Liban/Mauritanie, France, Belgique, Canada-Québec, Suisse, Cameroun. For each it shows notices seen and works confirmed, then says what could not be consulted. All §6 statistics match my own count of the site:
  - 69 existing works / 31 new ideas;
  - 95 with technology: IA 43, application 44, site web 45;
  - roles: objet 80, outil 31, livrable 11;
  - source countries: 45 / 8 / 6 / 5 / 3 / 1 / 1;
  - source types: 42 / 22 / 5.

  Evidence: `factory/evidence/R2c/`.
- **REC2 (51–100):** all 34 existing works in 51 to 100 show the source block and an « Angle resté ouvert ». Each angle names something real the source did not do: another terrain, language, period, method or tool. The proposed title and question take that angle. Evidence: `factory/evidence/REC2/`.
- **REC3b (51–100):** every title is French in cover-page form (main title, colon, precision). Every problématique is a real research question ending in « ? ». The same holds for all 100. Evidence: `factory/evidence/REC3b/`.
- **REC4:** there are 9 sub-fields: Sociolinguistique 17, Analyse du discours 14, Pragmatique 10, Sémiotique 12, Lexicologie 10, Corpus/TAL 10, Didactique 9, Phonétique 10, Syntaxe-sémantique 8. They are shown on `/sous-domaines/` and on every card. Evidence: `factory/evidence/REC4/`.
- **REC4b:** languages in play: Français 100, darija 78, arabe standard 48, tamazight 30, anglais 20, autre 1. The tamazight ideas use terrain that can be reached: the kabylophone communes in the north of the wilaya, Béjaïa, or online pages. Evidence: `factory/evidence/REC4b/`.
- **REC5:** `/idees/?startup=1` shows « 7 idée(s) sur 100 »: n° 53, 54, 55, 58, 80, 81, 88. In each, the deliverable is a site, app or online module for outside users, and the « Projet startup » block cites arrêté 008 de 2025. The basis of the rule is on `/methode/` §4 with links (arrêtés 1275/008, M'Sila, BBA incubator jury) and in `/decisions/` D10 and D15. No idea without a product deliverable is marked. Evidence: `factory/evidence/REC5/`.
- **R4 (51–100):** every idea is a one-student, one-semester mémoire with a named method, as arrêté 362 and the canevas require. Originality: I queried the BBA DSpace API on the topics of all 50 ideas (Yennayer, emballage, odonymie/toponymie, contes, néologismes, voyelles nasales, liaison, homophones, passé composé/imparfait, genre grammatical, WhatsApp, TikTok, traduction automatique, harga, recettes, accent, prononciation, négation, métaphore). No defended BBA mémoire is close to any of them. Each existing work's angle changes the corpus, terrain or method, as arrêté 1082 art. 5 requires. The specialisation problem with n° 75 and 76 is filed under R1b. Evidence: `factory/evidence/R4/`.

## Failed

### R1c: two of the 100 ideas are near-duplicates (n° 5 and n° 43)
- **Steps:** open `/idees/5/` and `/idees/43/`.
- **Expected:** « Exactly 100, no duplicates or near-duplicates … the site shows 100 distinct ideas ». The site's own rule (Méthode §5) is that two ideas on the same object with the same corpus, « ou qu'un jury considérerait comme le même sujet », are merged.
- **Seen:** both ideas take the digital adverts of Djezzy, Mobilis and Ooredoo on Facebook and Instagram, from 2023–2025 and 2025–2026, as their corpus. Both ask how the choice of languages serves persuasion:
  - n° 5: « Comment l'alternance … est-elle mise au service de la persuasion dans les publicités numériques des trois opérateurs … ».
  - n° 43: « Comment les opérateurs … combinent-ils image, texte multilingue (arabe, darija, français, tamazight) et format vidéo … quelles stratégies de persuasion en résultent ? ». Its method includes « analyse du choix des langues ».

  Two students in the same department picking these would be writing overlapping mémoires. Otherwise the 100 titles are distinct and every card and page shows its sub-field. Evidence: `factory/evidence/R1c/contenu-b-idee-5.txt`, `contenu-b-idee-43.txt`.
- **Where:** `src/data/ideas.json`, n° 5 (sociolinguistique, source Bounouala 2019) and n° 43 (sémiotique, source Bourenane 2017).

### R1b: n° 75 and n° 76 are didactics topics with no linguistic analysis, so they do not fit the « linguistique » master
- **Steps:** open `/idees/75/` and `/idees/76/`, read « Méthode ». Then read `/decisions/` D12 and `/methode/` §4.
- **Expected:**
  - The owner's words: « every one a topic a Master 2 student of French linguistics could take as a mémoire ».
  - The site's own rule: BBA has two separate masters (« linguistique » and « didactique des langues étrangères »), so didactics ideas are kept « toujours avec un angle linguistique (erreurs, interlangue, discours de classe) » (D12).
- **Seen:**
  - n° 75's method is « Analyse de contenu de documents générés (grille d'évaluation didactique) + enquête par questionnaire auprès d'enseignants ». It checks ChatGPT lesson sequences against the cycle moyen programme and surveys teachers' use.
  - n° 76's method is a « corrélation, écarts moyens, accord inter-correcteurs » of LLM and teacher marks, plus « analyse des commentaires selon les critères de l'évaluation formative ».

  Neither analyses language: no errors, interlanguage, discourse or lexicon. A jury of the linguistique master would send them to the didactics master. Compare n° 74, 77, 78, 79, 81 and 82, which do keep a linguistic analysis. Evidence: `factory/evidence/R1b/contenu-b-idees-51-100-texte-du-site.txt` (pages 75, 76).
- **Where:** `src/data/ideas.json`, n° 75 and 76.

### R4b / REC3: n° 88's field is pupils of 3e année primaire, who do not learn French in 2026–2027
- **Steps:** open `/idees/88/` and read « Résumé » and « Corpus ou terrain ». Then open `research/cadre-algerien.md` §5 (« Les langues en contact ») and its source, Radio algérienne, 30 July 2026: <https://news.radioalgerie.dz/fr/node/91421>.
- **Expected:** « realistic in Algeria (corpora and fieldwork a student here can reach) ». REC3: « a reachable corpus or field ».
- **Seen:**
  - The page says « En Algérie, le français commence en troisième année primaire ». The corpus is « 30 élèves de troisième année primaire de deux écoles de Bordj Bou Arréridj ». The angle is « au moment exact où commence l'apprentissage du français ».
  - The ministry's arrangements for the 2026/2027 school year, quoted in the project's own research and confirmed on the source page I fetched: « l'anglais … dès la 3e année primaire, tandis que le français sera enseigné à partir de la 4e année primaire ».

  A student defending in 2027 would find 3AP pupils who have had no French at all. As written, the perception and production test of French vowels cannot be run on them. This idea is also one of the 7 startup ideas. Evidence: `factory/evidence/R4b/contenu-b-idee-88.png`, `contenu-b-radioalgerie-91421.html`.
- **Where:** `src/data/ideas.json`, n° 88: titre, question, resume, corpus, angleOuvert. Presumably the fix moves it to 4e année primaire.

### R5: one false technology mark (n° 91), and the same platform typed differently across ideas
The « clear majority » part passes. 95/100 ideas are marked with type and role (no technology: 11, 35, 52, 82, 97), and `?tech=aucune` shows « 5 idée(s) ». Even if I drop the 23 ideas whose only mark is « the corpus was collected on Facebook/TikTok/WhatsApp… » (2, 4, 6, 12, 13, 15, 18, 21, 22, 23, 24, 32, 34, 37, 38, 46, 48, 50, 51, 59, 62, 79, 93), 72 remain. The marking itself is wrong in two places.

**1. n° 91 claims a website it does not involve.**
- **Steps:** open `/idees/91/`.
- **Expected:** « each marked with which of the three it involves ».
- **Seen:** « Site web, objet d'étude : Le lexique étudié est celui des réseaux sociaux et du web ». The corpus is elicited oral recordings of 20 speakers (« 60 items d'emprunts numériques élicités par images »). No website is studied, used or delivered; only the topic of the loanwords is « the web ». The idea is wrongly listed under the « Site web » filter. Its Praat mark (Application, outil) is correct. Evidence: `factory/evidence/R5/contenu-b-idee-91.png`.

**2. The same platform gets a different type from one idea to the next, so the Application and Site web filters split them arbitrarily.**
- **Steps:** read the « IA, application ou site web » block of the ideas listed below. Or filter `/idees/?tech=application` and then `?tech=site-web`: Facebook-corpus ideas appear under one or the other.
- **Seen:**

  | Platform | Typed « Application » | Typed « Site web » |
  |---|---|---|
  | Facebook | 5, 6, 15, 30, 48, 62, 69 | 13, 21, 23, 28, 34, 41, 43, 46, 47, 50, 51, 56, 67, 68, 98 |
  | Instagram | 5, 24, 37, 39, 42, 48 | 43, 50, 51 |
  | TikTok | 4, 5, 15, 27, 37, 42, 94 | 3, 7, 56 |
  | YouTube | 42 | 7, 26, 36, 38, 45, 79, 95 |

  For example, n° 46 (memes on Facebook) is « Site web » while n° 62 (memes on Facebook) is « Application ». n° 43 (operator ads on Instagram/Facebook) is « Site web » while n° 5 (the same ads) is « Application ». A reader who filters by « Application » to find the social-media topics misses half of them.
- **Where:** `src/data/ideas.json`, the `technologie[].type` of the ideas listed. It needs one rule, e.g. « réseau social consulté dans son application = application », applied to all of them.

## Could not be exercised here
None. Every row was exercised in the running instance.

## Also noticed
- **REC5, consistency only (not a failure):** n° 53 (a static site archive of recorded tales) is marked startup. n° 92 (a static site « atlas sonore » of recordings on a map) and n° 1 (an interactive online map) have the same kind of deliverable but are not marked. 53's rationale rests on a future app or audiobook version, which could be said of 92 too.
- **`/methode/` and `/decisions/` disagree:**
  - `/methode/` §5 says « au moins 8 idées chacun ; didactique limitée à 9 ».
  - `/decisions/` D6 says « Chacun compte au moins 5 idées. La didactique est plafonnée à 12 », and D12 says « au plus 12 ».

  The data (minimum 8, didactique 9) satisfies both, but the owner reads two different rules.
- **n° 94:** the « Angle resté ouvert » promises « l'analyse proprement syntaxique (négation, interrogation, dislocation) ». The proposed question and method cover interrogation, dislocation and ellipsis, not negation. Negation is idea n° 95.
- **n° 61:** the résumé and angle speak of « locuteurs kabylophones ou chaouiphones » and « le kabyle et le chaoui d'Algérie ». The corpus line only gives kab.wikipedia and kabylophone speakers from the Bibans or Béjaïa. `research/cadre-algerien.md` says chaoui needs a justified terrain, and none is given.
- **n° 80** is close to the R1b problem: a FOS needs-analysis and module-design method, with the linguistic part limited to medical terminology. I did not fail it, because FOS needs-analysis includes analysing specialist course discourse.
- **n° 2 and n° 93** use the same kind of corpus (WhatsApp groups of BBA students): 2 studies the functions of code-switching, 93 its syntax (Myers-Scotton). The methods and questions differ, so I did not count them as duplicates.
- **Roles sometimes inflated, where the idea already counts through another mark:**
  - 69: « Application, objet d'étude : Les publications proviennent de Facebook ».
  - 72: « Application, outil d'analyse : Un tableur … ».
  - 67 types the TreeTagger tagger as « Application », while 94 types « un étiqueteur morphosyntaxique automatique » as « IA ».
- **n° 92** (the parlers of the wilaya: /q/, interdentals, accent lexical) mostly describes the Arabic and Kabyle varieties. French enters only through the loanwords. It is acceptable in a French department, since its source is a Sétif 2 thesis in French, but it is the least « French » idea of 51–100.

## Fixer (contenu), 30/11/2026

- **R1c (n° 5 / n° 43): Fixed** (3d64faa). n° 43 is kept (D14, eastern Algerian source). n° 5 is replaced by idees-a#8 (Ouedkniss ads, sociolinguistique). n° 39, a near-duplicate of n° 38 found by contenu-a, is replaced by idees-a#29. See contenu-a-1.md.
- **R1b (n° 75, n° 76): Fixed** (ce4131a). Both keep their source and get a linguistic object (D12). n° 75 is now the linguistic analysis of the grammar explanations ChatGPT generates for the cycle moyen: whether the rules are correct, the metalanguage against the textbook's, and the examples. n° 76 is now the language of written corrective feedback, from the LLM against the teachers: feedback types (Ellis; Lyster and Ranta), metalanguage, modalisation, and errors caught or missed. Comparing the marks is now secondary. n° 80 (minor e) names the linguistic analysis of the course materials in its question, résumé and method.
- **R4b / REC3 (n° 88): Fixed** (ce4131a). The population is now 4e année primaire, where French starts from 2026-2027 (cadre §5), in the title, question, résumé, corpus and angle.
- **R5 (n° 91 and typing): Fixed** (0845d57). See contenu-a-1.md.
- **Minor: Fixed.** (a) RAPPORT §5 and curation.md now give the rules as D6/D12 state them (≥ 5 per sub-field, ≤ 12 didactique) and the counts as results (8 to 17, didactique 9) (3282bbe). (b) n° 94's angle now reads « interrogation, dislocation, ellipse ». (c) n° 61's résumé and angle now match its Kabyle corpus. (d) Startup marks: by D10, n° 53 is unmarked. Its archive is a research and heritage resource like n° 1's map and n° 92's atlas, and its rationale rested on a future product. 6 startup ideas remain: 54, 55, 58, 80, 81, 88 (ce4131a).
