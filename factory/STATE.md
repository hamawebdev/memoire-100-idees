# State (lead: this session; agents reach it via SendMessage to `main`)

Started 2026-11-30. Machine: 8 cores, Chrome at /usr/bin/google-chrome, Node 24, 545 GB free.
Interruptions: 1 network outage (all 10 agents stopped); all resumed by name with next step.
Agents: have WebSearch, WebFetch, SendMessage, Agent. WebFetch refused by DUMAS (use curl/API).

## Parts
| part | agent | state | next step |
|---|---|---|---|
| site | site | building | spine then pages (factory/parts/site.md) |
| run | run | building | RUN.md + tools (factory/parts/run.md) |
| rech-dz-est | rech-dz-est | researching | factory/parts/research.md |
| rech-dz-ouest | rech-dz-ouest | researching | " |
| rech-maghreb | rech-maghreb | researching | " |
| rech-france | rech-france | researching | " |
| rech-francophonie | rech-francophonie | researching | " |
| cadre | rech-cadre | researching | factory/parts/cadre.md |
| idees-a | idees-a | writing | factory/parts/idees.md |
| idees-b | idees-b | writing | " |
| curation | curateur | waiting on all research+ideas+cadre | |
| verif-liens, test-contenu, test-site | — | waiting on curation | |

## Agents
(name — id — role — status)
- probe — a21804f42c58c3ebf — probe — finished
- site — af737e2f1724870b1 — builder site — running
- run — a7256db547cfae31c — builder run — running
- rech-dz-est — a2353545047b78b1c — research — running
- rech-dz-ouest — a516d2b18b211d67a — research — running
- rech-maghreb — a8e897a9408f1424b — research — running
- rech-france — a940a0b53a9e0f894 — research — running
- rech-francophonie — ad2e22e90fae8470d — research — running
- rech-cadre — a444cebc11c1fa224 — cadre — running
- idees-a — a60059417ac948d64 — ideas A — running
- idees-b — a25d6f59b3115376b — ideas B — running
