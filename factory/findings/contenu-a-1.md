# Findings: contenu (share A: ideas 1–50, plus R1 across all 100), round 1, on commit 5b15925

Instance: `factory/tools/instance.sh start --commit 5b15925 --name contenu-a-1` (http://127.0.0.1:34381/). I read every page `/idees/1/` to `/idees/50/` on the running site, the way the owner would: an M2 linguistics student at BBA choosing a mémoire, and then the jury that would accept or refuse it. I also read the title, method and corpus of ideas 51–100 to compare all 100 pairs. To check the originality claims against what BBA has already defended, I compared the ideas with the 369 BBA master titles (`factory/tmp/curateur/bba-titles.txt`).

Site-level facts I saw: the catalogue lists 100 distinct `/idees/<n>/` links and says « 100 idées ». `/idees/101/` returns 404. All 100 titles are distinct. Every idea has French among its languages and its question ends with « ? ». 95 of the 100 ideas carry a technology mark; the 5 without one are 11, 35, 52, 82 and 97.

## Verified
- **R1b** (ideas 1–50): all 50 are sciences-du-langage subjects that a French department accepts (sociolinguistics, discourse, pragmatics, semiotics), each with a named linguistic framework. None is literature, translation studies or pure didactics.
- **R4** (ideas 1–50): each one fits an LMD M2 mémoire with one question, a limited corpus and a named method. I found no idea that repeats a defended title, either among its own source works or in the 369 BBA titles. The closest BBA titles are the 2023 code switching in class and the 2025 memes on Reddit; ideas 2 and 46 each change both the corpus and the medium, which is the change cadre-algerien.md §3 requires.
- **R4b** (ideas 1–50): every field can be reached from BBA in a semester. Most corpora are online and public. The rest are BBA students, wilaya schools (the autorisation is named in 7) and orthophonists and associations (9). The languages are the real Algerian ones. Kabyle is placed in the north of the wilaya (Djaâfra, El Main, Tafreg/Tefreg, Zemmoura), as cadre §5 says. Chaoui appears only through online pages (13, 48), never as fieldwork. Italian (« Autre ») appears only in 50, for ultras slogans.
- **REC2** (ideas 1–50): every one of the 34 existants among 1–50 shows a source block and an « Angle resté ouvert ». Each angle names a real change from the source: corpus, platform, language, period, method or the IA comparison. None is a reworded repeat.
- **REC3** (ideas 1–50): every idea names its method (with authors) and gives a sized corpus (numbers, places, period, how it is collected) and a feasibility note that holds for one student in a semester.
- **REC3b** (ideas 1–50): titles and questions are correct French that could go on a cover page, and every question is a real question. Several titles have a catchy first part followed by a subtitle (« Dire merci à une machine : … », « Faire cliquer : … »). That is ordinary practice, so I did not report it.

## Failed

### R1: two pairs of ideas are near-duplicates (same object and same kind of corpus; the methods overlap)
- Steps: open `/idees/5/` and `/idees/43/`, then `/idees/38/` and `/idees/39/`.
- Expected: « no duplicates or near-duplicates » (PLAN: no two ideas with the same object, corpus and method).
- Seen:
  - **5 and 43, same subject.** Both study the digital advertising of the same three operators (Djezzy, Mobilis, Ooredoo) on their official Facebook/Instagram (+TikTok) pages, 2023–2026. Both code the choice of languages, including darija, tamazight and French, and relate it to persuasion. Both build on a source about the operators' earlier ads with Nedjma. Idea 5 frames it as sociolinguistic code-switching plus a persuasive function. Idea 43 frames it as semio-pragmatic image analysis plus language choice plus persuasion. A jury would call them one subject. Evidence: `factory/evidence/R1/contenu-a-idee-5.{png,txt}` and `contenu-a-idee-43.{png,txt}`.
  - **38 and 39, near-duplicate.** Both take short Algerian humorous sketches published online (web series on YouTube in 38, Instagram sketches in 39). Both analyse the implicit and the humour carried by the darija/French alternation with Ducrot and Kerbrat-Orecchioni, then test how others interpret it. In 38, 30 spectators do the test. In 39, LLMs do it, plus 30–40 students. Only the LLM evaluator and the platform differ, and the analysis core is the same.
- Where: `src/data/ideas.json`, records 5 and 43, and 38 and 39. One of each pair should be merged into the other or replaced. For 38/39, an alternative is to make the subjects clearly different, for example by dropping the human-interpretation test from 39.

### R5: the same platform is marked « Application » in some ideas and « Site web » in others, so the technology filter splits identical cases
- Steps: open `/idees/index.html?tech=application&q=TikTok` and you get 8 ideas (4, 5, 15, 27, 37, 42, 56, 94). Then open `/idees/index.html?tech=site-web&q=TikTok` and you get 4 ideas (3, 7, 56, 96). Ideas 3 and 7, both about TikTok, do not appear under « Application ».
- Expected: each idea « marked with which of the three it involves », so that the owner can browse by AI / app / website.
- Seen (type of the « objet » entry by platform, from the idea pages):
  - TikTok: marked site-web in 3 and 7; marked application in 4, 5, 15, 27, 37, 42 and 94.
  - Facebook: marked site-web in 13, 21, 23, 28, 34, 41, 46, 47, 67, 68 and 98; marked application in 6, 15, 30, 62 and 69.
  - Facebook and Instagram pages: marked site-web in 43, 50 and 51; marked application in 5 and 48.
  - YouTube is site-web throughout (26, 36, 38, 45, 79, 95), and WhatsApp and Messenger are application throughout. Both of those are consistent.
  - The clearest contradiction is 5 against 43: the same operators' pages are « Application » in one and « Site web » in the other.

  Evidence: `factory/evidence/R5/contenu-a-tiktok-application.{png,txt}` and `contenu-a-tiktok-site-web.{png,txt}`.
- Also overstated: in **18** the only mark is « Site web, objet d'étude » because the ministry's communiqués happen to be published on websites. The object of study is institutional and press discourse, so the website is just where the texts are published, not what is studied. In **7**, TikTok and YouTube are marked « objet d'étude », but the corpus is a questionnaire and group interviews about representations. The platforms are only declared exposure. Neither is a fabrication, but both make the AI/app/web count look higher than it is. The overall count is not at risk: 95 of 100 against a target of ≥ 70.
- Where: the `technologie[].type` field in `src/data/ideas.json`. One rule per platform is needed: social networks used through their mobile app (TikTok, Instagram, Facebook, WhatsApp) marked « application », and YouTube or press sites marked « site-web », or any other single rule applied everywhere.

## Could not be exercised here
- REC2 and R4: I did not open the 34 source works themselves, so I cannot confirm that each « angle resté ouvert » describes its source accurately. That is the link verifiers' job (R3c). I judged only whether the stated angle is a real new angle.

## Also noticed
- **Close pairs that I checked and judged distinct.** I list them so the curator can look again if one of them is changed.
  - 2 and 93: the same WhatsApp groups of BBA students. 2 is about the functions of code switching and 93 about its syntax (the Matrix Language Frame model).
  - 41 and 68: comments under Algerian newspapers' Facebook posts, annotated by 3 humans and an LLM. 41 annotates irony and 68 annotates polarity.
  - 63 and 64: machine translation of darija into French. 63 covers fixed expressions only; 64's error grid also lists « expressions figées ».
  - 35 and 73: recorded conversations of BBA students. 35 is about religious formulas and 73 about discourse markers; « wallah » appears in both.
  - 26 and 37: online scientific and medical popularisation.
  - 3 and 56: French–darija lexical creation on TikTok, spoken in 3 and in written comments in 56.
  - 12 and 13: choice of script for tamazight online.
- **13:** the research question is only about tamazight scripts and does not mention French, which is just one coded language among others. A French-department jury could ask where French comes in. This is not a failure, because French is in the corpus coding and in « langues ».
- **22:** the résumé says « passage au darija ». Everywhere else the site writes « la darija ». This is a résumé, not the title.
- **40:** the résumé says « soumet 40 proverbes en arabe algérien, en arabe et en français », which is ambiguous: does it mean three versions of each proverb?
