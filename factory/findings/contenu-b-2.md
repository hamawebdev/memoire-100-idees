# Findings: contenu (share B), round 2, on commit fce6402

Instance `tcb2` was started with `factory/tools/instance.sh start --commit fce6402`. I started again from the beginning: I fetched and read all 100 idea pages, `/idees/`, `/sous-domaines/`, `/methode/` and `/decisions/`. I compared each page field by field with what I captured in round 1 at 5b15925. 31 ideas changed. I read every changed page in full, and every technology block of the 100. I took catalogue screenshots at 390 px with `?startup=1` and `?tech=aucune`, and page screenshots of n° 5, 75, 76, 88 and 91 at 390 px. None had horizontal overflow, console errors or failed requests. I searched the BBA DSpace API again for the new topics. Evidence is in the `contenu-b-r2-*` files under `factory/evidence/<row>/`, including the full text of the site (`R1b/contenu-b-r2-idees-1-100-texte-du-site.txt`) and a one-line-per-idea table (`R1c/contenu-b-r2-tableau-100-idees.tsv`).

## Verified
- **R1c:** the site shows 100 cards and 100 distinct titles, and every card and page shows its sub-field. The counts per sub-field are unchanged: 17, 14, 10, 12, 10, 10, 9, 10, 8.
  - n° 5 is now « Les langues du commerce en ligne algérien … petites annonces d'Ouedkniss », a new idea. It no longer overlaps n° 43, and it is distinct from n° 57 (names of apps and start-ups).
  - n° 39 is now « S'excuser devant ses abonnés » (pragmatics of public apologies). It is distinct from n° 36, 37 and 38.
  - I found no other near-duplicate pair.
- **R1b (n° 75, 76, 80):** all three now carry a linguistic analysis in their question and method.
  - n° 75: « Analyse linguistique des explications générées (grammaire pédagogique : exactitude des règles, métalangage comparé au manuel, typologie des erreurs, complexité syntaxique) ».
  - n° 76: written corrective feedback (Ellis; Lyster and Ranta), metalanguage and modalisation of the comments, errors caught or missed. Comparing the marks is now secondary.
  - n° 80: the question now asks about « difficultés linguistiques (termes médicaux de formation savante, structures du discours des cours) », and the method adds a linguistic analysis of the course materials.
- **R4b / REC3 (n° 88):** the title, question, résumé, corpus and angle now say « quatrième année primaire ». The résumé says French is taught from 4e AP since the 2026-2027 school year, which matches the ministry text (Radio algérienne, 30 July 2026). The field can be reached.
- **R5:**
  - Majority: 93 of 100 ideas are marked. The 7 without technology are 7, 11, 18, 35, 52, 82 and 97, and `?tech=aucune` shows « 7 idée(s) sur 100 ». n° 7 and n° 18 lost marks that only named where their sources came from, which is honest. If I also drop the 23 ideas whose only mark is "the corpus was collected on platform X" (2, 4, 6, 12, 13, 15, 21, 22, 23, 24, 32, 34, 37, 39, 46, 48, 50, 51, 56, 59, 62, 93, 94), 70 remain. That is still a clear majority.
  - n° 91 now shows only « Application, outil d'analyse : Praat ». The false « Site web » mark is gone.
  - D17 is applied consistently across all 100:

    | Type | Platforms and tools |
    |---|---|
    | Application | WhatsApp, TikTok, Instagram, Messenger, Discord, Google Play, Duolingo; Praat, AntConc, TXM, TreeTagger, ELAN |
    | Site web | Facebook (22 ideas, all « Site web »), YouTube, Ouedkniss, Wikipédia, Google Maps/OpenStreetMap, blogs, WebMAUS |
    | IA | ChatGPT and the other language models, Whisper and YouTube's automatic subtitles |

    No platform carries two types any more. Ideas that mix Facebook and Instagram now get one entry per platform (e.g. 43, 48, 50, 51).
- **REC5:** `?startup=1` shows « 6 idée(s) sur 100 »: n° 54, 55, 58, 80, 81, 88. Each delivers a product for outside users (an online observatory, a glossary, an online module, an app, online exercises) and cites arrêté 008. n° 53 is no longer marked, which makes it consistent with n° 1 and n° 92 under D10. The basis of the rule is still shown on `/methode/` §4 and in `/decisions/` D10. `/methode/` §6 says « Start-up : 6 idées (n° 54, 55, 58, 80, 81, 88) ».
- **REC2 / REC3b / REC4 / REC4b:**
  - Every « existant » still shows an open angle. The ones that changed, 75 and 76, state theirs against their source.
  - The new titles and questions (5, 39, 75, 76, 80, 88) are French cover-page wording and end with « ? ».
  - Language counts: Français 100, darija 78, arabe standard 49, tamazight 29, anglais 19, autre 1.
- **R2c and the `/methode/` statistics:** every figure in §6 matches my own count of the site.
  - Totals: 67 existants and 33 nouveaux; 93 ideas with technology (IA 42, application 45, site web 51).
  - Roles: objet 77, outil 29, livrable 11.
  - Sources by country: Algérie 44, France 7, Maroc 6, Belgique 5, Canada 3, France-Tunisie 1, Suisse 1. By type: 40 master's, 22 theses, 5 others.
  - The per-sub-field table also matches (for example Sociolinguistique 17 = 13 + 4, 15 with technology; Pragmatique 10 = 5 + 5, 9 with technology).
  - The « Pays et sources couverts » table is unchanged.
- **Minor items from round 1:**
  - `/methode/` §5 now says « Les règles sont celles des décisions D6 et D12 : au moins 5 idées par sous-domaine, au plus 12 en didactique … Résultat obtenu : de 8 à 17 … dont 9 en didactique ». This agrees with `/decisions/` D6 and D12.
  - n° 94's angle now reads « (interrogation, dislocation, ellipse) ».
  - n° 61's résumé and angle now speak only of kabylophone speakers and « le kabyle d'Algérie », which matches its corpus.

## Failed

### R4: n° 76's rewritten topic is close to a mémoire defended in the BBA French department in 2025, which the page does not mention
- **Steps:** open `/idees/76/`. Then search the BBA repository for « rétroaction corrective »: <https://dspace.univ-bba.dz/handle/123456789/786>. The API result is saved as `factory/evidence/R4/contenu-b-r2-bba-retroaction-corrective.json`.
- **Expected:** the owner asked that each idea fit « its originality rules » (arrêté 1082 art. 5: topics are checked against titles already defended). The site's D14 says the full list of BBA titles was compared and that topics already defended locally were dropped or adjusted. REC2 asks that the angle left open be stated against the work it builds on.
- **Seen:**
  - n° 76 is now « La rétroaction corrective de l'IA et des enseignants : analyse linguistique des commentaires portés sur des productions écrites d'élèves de 4e année moyenne ». Half of its object is the typology of the teachers' written feedback.
  - « La rétroaction corrective à l'écrit dans l'enseignement/apprentissage du FLE : cas des apprenants de 3e année secondaire » (Ben Herira, Adjil, Benkhrefallah, BBA, 2025) studies exactly that. Its abstract: « les différentes formes de rétroaction utilisées par les enseignants lors de l'évaluation des productions écrites des apprenants ».
  - n° 76 is not a copy, since the LLM comparison and the 4e AM level are new. But its page cites only a 2014 Grenoble mémoire, and its angle is written against that one. A student who picks n° 76 would meet this local 2025 title at topic validation without being warned. The idea needs this mémoire named, with the angle stated against it: the LLM's feedback, the cycle moyen level, and its metalanguage.
- **Where:** `src/data/ideas.json`, n° 76 (`source` and/or `angleOuvert`, `resume`). This came in with fix ce4131a.

## Could not be exercised here
None.

## Also noticed
- **Two roles were lost in the D17 rewrite.**
  - n° 56 folds AntConc into its TikTok « Application, objet d'étude » line (« le concordancier AntConc sert en outre à extraire et compter les formes hybrides »). In round 1 it had its own « Application, outil d'analyse » entry.
  - n° 94 folds the automatic POS tagger into its TikTok « Application, objet d'étude » line. In round 1 it was a separate « IA, outil d'analyse » entry.

  Both ideas still count in the type filters. But the tool now shows as « objet d'étude » on both pages, and the « outil d'analyse » count in `/methode/` §6 (29) leaves both out. This is a small marking inaccuracy, not a type error.

## Fixer (contenu), round 2

- **R4 (n° 76): Fixed** (2d096a4).
  - I opened the BBA record myself, three ways: the DSpace API (`/server/api/pid/find?id=hdl:123456789/786` → item cd1ad11a-…), the page rendered in headless Chrome, and the cover of the deposited PDF. Ben Herira, Adjil and Benkhrefallah, Master « didactique des langues étrangères », BBA, 2024-2025.
  - Following D14, it replaces the Grenoble 2014 mémoire as n° 76's source. The URL is the item page that opened, `https://dspace.univ-bba.dz/items/cd1ad11a-5dd7-483a-a554-396c81e7bc70`, the same pattern as the other BBA sources.
  - The idea now centres on feedback produced by an AI. Its résumé names the BBA mémoire. Its angle is stated against it: AI feedback, a linguistic analysis (metalanguage, modalisation, errors), the cycle moyen, and the teachers' comments only as a comparison.
  - The count of existing works stays at 67. RAPPORT and curation.md are updated (Algérie 45, of which BBA 7; France 6).
- **Also noticed (n° 56, n° 94): Fixed** (3cec1dc). A separate « outil » entry is impossible, because the validator allows one entry per type and both the object and the tool are « application ». As the lead decided, the main role stays « objet », and the detail now says « Outil d'analyse : … » for AntConc (56) and for the tagger (94).
