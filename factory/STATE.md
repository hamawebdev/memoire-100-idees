# State (lead: this session; agents reach it via SendMessage to `main`)

Started 2026-11-30. Machine: 8 cores, Chrome at /usr/bin/google-chrome, Node 24, 545 GB free.
Interruptions: 1 network outage (all 10 agents stopped); all resumed by name with next step.
Agents: have WebSearch, WebFetch, SendMessage, Agent. WebFetch refused by DUMAS (use curl/API).

## Parts
| part | agent | state | next step |
|---|---|---|---|
| site | site | finished; verified on seed (site-1, site-2) at f180fa9 | last pass on final data |
| run | run | finished 336fea1 | — |
| rech-dz-est | rech-dz-est | finished 6927cec (25 cand.) | — |
| rech-dz-ouest | rech-dz-ouest | finished d76cdea (25 cand.) | — |
| rech-maghreb | rech-maghreb | finished e262a68 (25 cand.) | — |
| rech-france | rech-france | finished e3902f1 (23 cand.) | — |
| rech-francophonie | rech-francophonie | finished 83e4596 (25 cand.) | — |
| cadre | rech-cadre | finished 6ef600d (startup CONFIRMÉ) | — |
| idees-a | idees-a | finished d5f237b (40 cand.) | — |
| idees-b | idees-b | finished 1fb5286 (37 cand.) | — |
| curation | curateur | built 4ee01d0 (69 existants / 31 nouveaux) | testing |
| verif-liens, test-contenu, test-site | — | waiting on curation | |

## Agents
(name — id — role — status)
- probe — a21804f42c58c3ebf — probe — finished
- site — af737e2f1724870b1 — builder site — finished fd29d1a
- test-site — (see spawn) — tester site r1 — running
- run — a7256db547cfae31c — builder run — finished
- rech-dz-est — a2353545047b78b1c — research — running
- rech-dz-ouest — a516d2b18b211d67a — research — running
- rech-maghreb — a8e897a9408f1424b — research — running
- rech-france — a940a0b53a9e0f894 — research — running
- rech-francophonie — ad2e22e90fae8470d — research — running
- rech-cadre — a444cebc11c1fa224 — cadre — running
- idees-a — a60059417ac948d64 — ideas A — running
- idees-b — a25d6f59b3115376b — ideas B — running
- curateur — a15b12aaae9e9a418 — curation — finished 4ee01d0
- test-site — aa55f624fdba90853 — tester site r1 — done (8 ok, 1 failed)
- fix-site-1 — aafed4a5a58def327 — fixer R6d — finished 2dff92d
- verif-liens-a — a0c6f1c7f69dc9039 — tester links 1–50 — running
- verif-liens-b — a7b15c053a1b9014a — tester links 51–100 — running
- test-contenu-a — ab0c2df36826739c1 — tester content 1–50 + dedup — running
- test-contenu-b — a459d77e4b474e4bf — tester content 51–100 + stats — running
- test-final-site — (spawned) — last-pass site walk on c8cd64c — running
- fix-site-1 — round 2 done bf45a87/c8cd64c (œ, startup search)
- fix-contenu — a1695cf1628811efb — fixer data — finished d743cc1
- verif-liens-a — done: 35/35 verified (liens-a-1.md, cdea1b1)
- verif-liens-b — done: 34/34 verified (liens-b-1.md, 0b23b49)
- test-final-site — a7bbd97b294c52fc0 — last-pass site — r1 done: 11 ok, 2 failed (R6d languages, D1 README)
- test-live — a070d01d54435271b — live site walk — done: 12/12 verified (live-1.md)
## Run finished 2026-11-30 ~21:20. Published https://hamawebdev.github.io/memoire-100-idees/ (gh-pages from af1ae4b). Report: factory/REPORT.md. All ledger rows verified.
