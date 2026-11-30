# Findings: contenu (share A), round 3 (R5 re-walk), on commit b67c923

I started instance `contenu-a-3` with `factory/tools/instance.sh start --commit b67c923`. Compared with fce6402, the data changed in the `technologie` field of ideas 8, 25, 56, 64, 65, 66 and 94, and in idea 76 (source, title, angle and summary, which belong to share B). I walked R5 again over all 100 ideas.

Note: another agent uses the same scratchpad and overwrote my file of the round-2 data. To get the comparison above, I extracted both commits again straight from git.

## Verified

**R5: every platform named in a corpus now carries its D17 mark.**

- **Data, all 100 ideas.** For each idea I looked for platforms and tools named in the corpus, question, résumé, method and feasibility fields, and checked that the matching type is marked. The only remaining gaps are deliberate or not real:
  - **7**: TikTok and YouTube appear only as platforms the pupils mention in a questionnaire. Leaving them unmarked follows the overstatement fix from round 1.
  - **90**: YouTube was the corpus of the source work, not of this idea.
  - **57**: Ouedkniss appears only as a brand name inside the studied corpus of app names.
  - **86**: Praat is named only as an alternative to a spreadsheet for the calculations.

  None of these four contradicts D17.
- **The five ideas from round 2**, as shown on their pages:
  - **8** now has Site web, objet: « chaînes YouTube éducatives ».
  - **25** now has IA, objet; Site web, objet (Facebook); and Application, objet (Instagram). Seen at 390 px, with no overflow.
  - **64** now has Site web, objet (Facebook comments).
  - **65**: its site-web entry is now « objet » (Facebook and YouTube comments), and the online release is still named in the detail.
  - **66** now has Site web, objet (Facebook and YouTube).
- **Filters combined with searches on the running site.** Each line gives the number of ideas the search returns alone, then with the filter.

  | Search | Without filter | With filter | Missing under the filter |
  |---|---|---|---|
  | Facebook | 27 | 27 (Site web) | none |
  | YouTube | 14 | 12 (Site web) | 7 and 90, as explained above |
  | TikTok | 11 | 10 (Application) | 7 |
  | Instagram | 10 | 10 (Application) | none |
  | WhatsApp | 3 | 3 (Application) | none |

  Evidence: `factory/evidence/R5/contenu-a-r3-*.{png,txt}`.
- **No regressions.** On all 100 pages, the technology badges match `technologie`, every technology detail is shown, and the titles match. 93 ideas carry a technology. Ideas 56 and 94 now name their analysis tool inside the « objet » entry, which is honest. Idea 76's new source (BBA 2025, on written corrective feedback in 3e AS) gets a real new angle: the AI as the producer of the feedback, its linguistic analysis, and the cycle moyen. This creates no near-duplicate: 72, 74 and 76 remain distinct.

## Failed
None.

## Could not be exercised here
None for R5.

## Also noticed
Nothing.
