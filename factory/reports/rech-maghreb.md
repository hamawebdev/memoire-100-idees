# rech-maghreb notes
- started 2026-11-30; zone Tunisie, Maroc, Liban, Mauritanie.
- Toubkal (IMIST, Morocco, DSpace 7) API works: https://toubkal.imist.ma/server/api/discover/search/objects?query=... Mostly doctoral theses (FLSH Dhar El Mahraz Fès, Saïs Fès, Rabat Agdal). Raw results in factory/tmp/rech-maghreb/q*.json.
- Plan: confirm record pages (handle URL) by curl, write candidates incrementally (commit every ~5).
- DONE: 25 candidates (all existant, all links opened 2026-11-30): 16 Toubkal (Maroc, doctoral theses; 14 cover pages read in PDF), 9 HAL/TEL (Tunisie 6 incl. Sfax + 2 cotutelles Carthage/Tunis El Manar, Liban 2 incl. cotutelle Balamand, Mauritanie 1).
- Report: research/rech-maghreb.md.
- Decisions: (1) used doctoral theses because Moroccan/Tunisian master mémoires are not online; ideas scaled to M2. (2) included French-defended theses on Tunisian/Lebanese/Mauritanian terrains (pays=France) since zone repositories are offline; may overlap rech-france -> curator dedups by URL. (3) HAL fetched with default curl UA (browser UA hits Anubis anti-bot). (4) Translit of Arabic author name 38090 is mine.
- Unreachable: theses.ma, uma.rnu.tn, flah.uma.tn, ul.edu.lb, una.mr.
