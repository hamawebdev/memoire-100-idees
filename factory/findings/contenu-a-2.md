# Findings: contenu (share A: ideas 1–50, plus R1 across all 100), round 2, on commit fce6402

Instance `contenu-a-2`, started with `factory/tools/instance.sh start --commit fce6402`. Compared with 5b15925, the data changed in ideas 3, 5, 6, 7, 13, 15, 18, 22, 29, 30, 38, 39, 40, 42, 43, 48, 50 and 51 among 1–50, and in 53, 56, 61, 62, 69, 72, 73, 75, 76, 79, 80, 88, 91, 94 and 96 among 51–100. I re-read each changed idea of 1–50 on the site and checked the changed ideas of 51–100 for new duplicates. For all 100 pages I compared what the page shows (tech badges, title, statut badge) with `ideas.json`: no mismatch. The catalogue now says 67 existants and 33 nouveaux. 93 ideas carry a technology; the 7 without are 7, 11, 18, 35, 52, 82 and 97.

## Verified
- **R1**: the round-1 failure is fixed.
  - Idea 5 is now « Les langues du commerce en ligne algérien … petites annonces d'Ouedkniss ». It is new, in sociolinguistics, built on 400 BBA ads with a quantitative coding of languages and scripts. Its nearest neighbours are 1 (shop signs in BBA), 10 (administration websites), 52 (packaging) and 57 (names of apps and start-ups). Each has a different object and corpus, so 5 is not a duplicate.
  - Idea 39 is now « S'excuser devant ses abonnés : l'acte d'excuse publique … influenceurs algériens ». It is new, in pragmatics, using Olshtain and Cohen and face theory on 15 videos and 450 comments. Its neighbours 27 (coaching influencers), 34 (complaints and replies on company pages) and 37 (doctors on TikTok) study other speech acts and other corpora. Not a duplicate.
  - 43 is now the only idea on the operators' ads, and 38 the only one on the implicit in Algerian sketches.
  - The changed ideas of 51–100 (75, 76, 80 and 88 rewritten, 61 with a new angle) do not create a new pair. 76 (feedback from an LLM against teachers, 4AM pupils) stays distinct from 72 (correctors against interference errors, L1 students) and from 74 (ChatGPT revision of drafts).
  - The close pairs I listed in round 1 are unchanged and still distinct.
- **R1b, R4, R4b, REC3** (ideas 1–50): the two new ideas pass. 5 is sociolinguistic, its corpus can be filtered by wilaya on Ouedkniss, and French, darija and MSA are in play. 39 is pragmatic, with public videos and a sized corpus. Both name their method.
- **REC2** (ideas 1–50): 5 and 39 are now nouveaux, so they need no angle. 43's source now notes the repository record's own title next to the PDF's title. The angle of 43 is unchanged and is still a real new angle.
- **REC3b**: 13's question now asks « quelle place le français y occupe-t-il face au tamazight et à l'arabe ». It is correct French and answers my round-1 note. The titles and questions of 5 and 39 are correct, cover-page French.
- **Round-1 « Also noticed »**: 22 now reads « passage à la darija ». 40 now reads « soumet 40 proverbes en arabe algérien à deux modèles », which is no longer ambiguous.
- **R5, the parts that hold**: TikTok, Instagram, WhatsApp, Messenger and Discord are typed « Application » everywhere they are studied. YouTube and Facebook pages are « Site web ». Whisper and other automatic transcription is « IA » everywhere (3, 26, 27, 36, 38, 73, 79, 95, 96). Praat, AntConc, TXM, IRaMuTeQ and ELAN are « Application ».
  - `?tech=application&q=TikTok` gives 10 ideas: 3, 4, 15, 27, 37, 39, 42, 56, 94 and 96. Every idea about TikTok is there.
  - `?tech=site-web&q=TikTok` gives 5 ideas (15, 39, 42, 56, 96). Each of them also studies YouTube or Facebook.
  - The overstated marks are gone: 7 and 18 now show « Aucune » and appear under `?tech=aucune` (7 ideas).
  - Evidence: `factory/evidence/R5/contenu-a-r2-*.{png,txt}` and `factory/evidence/R1/contenu-a-r2-idee-{5,39}.{png,txt}`. Both pages are at 390 px with no overflow.

## Failed

### R5: D17 is still not applied to every idea. Some ideas whose corpus comes from Facebook, Instagram or YouTube carry no mark for that platform, while ideas with the same kind of corpus do
- Steps:
  - `/idees/index.html?q=Facebook` gives 27 ideas. `/idees/index.html?tech=site-web&q=Facebook` gives 24. The missing three are **25, 64 and 66**.
  - `/idees/index.html?q=Instagram` gives 10 ideas. `?tech=application&q=Instagram` gives 9. The missing one is **25**.
- Expected: D17, « une même plateforme doit recevoir la même étiquette partout, sinon les filtres du site trompent », and R5 « each marked with which of the three it involves ».
- Seen:
  - **25**: its corpus is « 25 publicités de marques algériennes publiées sur Facebook et Instagram » and it is marked IA only. Idea 24 (ads on Instagram) and idea 43 (ads on Instagram and Facebook) mark the same kind of corpus as Application objet and Site web objet.
  - **64** (« tirés de commentaires Facebook ») and **66** (« commentaires Facebook/YouTube algériens ») are marked IA only. **65** has the same comment corpus and is marked Site web only as a livrable. Meanwhile 28, 41, 68 and 69, which also pair IA with Facebook comments, each carry « Site web, objet d'étude : les commentaires … proviennent de pages Facebook ».
  - **8**: the question and the summary name « chaînes en ligne » and « chaînes YouTube éducatives » among what parents choose, but only « Application » is marked.
  - Evidence: `factory/evidence/R5/contenu-a-r2-all_q_Facebook.{png,txt}`, `contenu-a-r2-site-web_q_Facebook.{png,txt}`, `contenu-a-r2-all_q_Instagram.{png,txt}` and `contenu-a-r2-application_q_Instagram.{png,txt}`.
- Where: `technologie` in `src/data/ideas.json` for 8, 25, 64, 65 and 66. The fixer's check script apparently looks only at the `detail` texts, not at the platforms named in `corpus` and `resume`. This is small compared with round 1: 5 ideas, and the AI count is not affected. But it is the same defect, and it is what the site's filters show.

## Could not be exercised here
- REC2: as in round 1, I did not reopen the source works; that is the link checkers' job.

## Also noticed
- Nothing else. The pages of 1–50 that the fix touched render correctly, and their badges match the data.

## Fixer (contenu), round 2

- **R5: Fixed** (3cec1dc). D17 is now extended by the lead: when the corpus is collected from a platform, the idea carries that platform's mark with role « objet ».
  - Marks added: n° 8 (YouTube channels → site web), n° 25 (Facebook → site web; Instagram → application), n° 64 and n° 66 (Facebook/YouTube comments → site web).
  - n° 65: its site-web entry is now « objet »; the online release of the corpus is named in the detail.
  - Left unmarked: n° 7 (the platforms are only declared by the pupils) and n° 90 (YouTube was the source's corpus, not this idea's).
  - `factory/tmp/fix-contenu/check.py` now reads the corpus, method, question and résumé, and requires an « objet » entry for any platform named in the corpus. It passes.
