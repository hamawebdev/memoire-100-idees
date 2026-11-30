# idees-a — notes

Done: 40 candidates in factory/work/candidates/idees-a.json (10 each: sociolinguistique, analyse-du-discours, pragmatique, semiotique); 35 with technology; 5 existant, 35 nouveau. research/idees-a.md written.
Source batches + validator: factory/tmp/idees-a/batch*.json, build.py (gitignored; rerun `python3 factory/tmp/idees-a/build.py` to rebuild + validate).

Decisions:
- 40 ideas (top of 35–40 range) so the curator can drop weaker ones.
- An online questionnaire is not counted as "site-web/outil" (would inflate tech count dishonestly).
- IRaMuTeQ / TXM typed as `application` role `outil` (part spec lists them as tool examples; C4 has no "logiciel" type).
- Existing works found during originality checks were written as `existant` (5), each fetched and matched; UMMTO pages are JS-rendered so metadata was read through the DSpace REST API (noted in preuve).
- UMMTO emoji (2021) and tifos (2023) works typed `memoire-master` from speciality + length (dc.type only says "Thesis").
- Tifos idea uses langue `autre` (Italian in ultras slogans).

Outside my part: the Univ. BBA memes thesis (dspace.univ-bba.dz handle 123456789/804) may also appear in rech-dz-est's candidates — curator should dedupe.
