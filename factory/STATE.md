# State (lead: this session; agents reach it via SendMessage to `main`)

Started 2026-11-30. Machine: 8 cores, Chrome at /usr/bin/google-chrome, Node 24, 545 GB free.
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
