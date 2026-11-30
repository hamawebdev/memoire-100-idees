# curateur — notes

Done (30/11/2026):
- src/data/ideas.json: 100 ideas, `node scripts/validate-ideas.mjs --final` OK. 69 existants / 31 nouveaux; 95 with technology (IA 43, application 44, site web 45); startup 7 (n° 53, 54, 55, 58, 80, 81, 88).
- Sub-fields: socio 17, discours 14, pragmatique 10, sémiotique 12, lexicologie 10, corpus/TAL 10, didactique 9, phonétique 10, syntaxe-sémantique 8.
- Languages: français 100, darija 78, arabe standard 48, tamazight 30, anglais 20.
- research/RAPPORT.md (rendered on /methode/), factory/work/curation.md (per-file counts, rules, every dropped candidate with its reason, n° → candidate map).
- All 200 candidates from 8 files pooled (rech-dz-est final 25 included; 22 retained, all 4 BBA works).
- Re-opened all 69 source links (DSpace API / HAL API / page): 69 match title + author. n° 43: repository title differs from PDF cover title used in the source (same author/year/subject), kept, preuve explains.
- Looked at the site from the working tree (instance curateur1, stopped): home 1280, catalogue 390, /methode/ 1280, /idees/53/ 390; no overflow, no console problems. Screens in factory/tmp/curateur/shots/.

Decisions:
- 69 existants > plan aim 35–55: rule "every confirmed one that is a good fit" applied first; 45 Algerian sources.
- Dedupe preference: BBA > East Algeria > other Algeria > closest foreign > new idea.
- Dropped a candidate because BBA DSpace already holds a 2023 mémoire on code switching in French classes at BBA (arrêté 1082 art. 5).
- Startup marked on 7 only (product with real users); not padded to 8.
- Mozabite candidate dropped (terrain far from BBA, cadre §5).

Build scripts (ignored by git): factory/tmp/curateur/{sel.py,build.py,drops.py,write_curation.py,checklinks.py}.
