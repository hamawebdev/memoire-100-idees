# rech-dz-ouest notes

## Done
- factory/work/candidates/rech-dz-ouest.json: 25 candidates, all `existant`, each source URL opened and matched on 2026-11-30 (title, author, institution, year). Final re-fetch of all 25 URLs: 25 x HTTP 200 (factory/tmp/rech-dz-ouest/final-url-check.txt).
- research/rech-dz-ouest.md: repositories, failures, volume, trends (French).
- Evidence dumps: factory/tmp/rech-dz-ouest/bouira-conf.txt, d7-conf.txt, chlef2093.txt (first page of thesis, institution proof).

## Sources: Bouira 12, Tlemcen 6, Tiaret 4, Ouargla 2, Chlef 1 (21 master, 4 doctoral theses).

## Decisions
- Tiaret and Chlef run DSpace 7 (Angular): the handle page's raw HTML only says "DSpace" until JS runs; metadata were read from the same repository's REST API (server/api/pid/find?id=hdl:...). The handle URL is kept as `url` (opens the record in a browser). A curl-only verifier will not see the title in the HTML; use the API or a browser.
- Tlemcen (also DSpace 7) renders the title server-side, so curl sees it.
- Two sources come from computer-science masters (Bouira 19069 Whisper code-switching; Ouargla 36804 darija preprocessing). Kept because they are real final-year works and the idea takes the linguistic angle they left open.
- Chlef 2093: the metadata do not name the institution (dc.publisher holds the supervisor's name). The institution was confirmed from the full-text first page ("Université Hassiba Benbouali de Chlef … Soutenue le 05/02/2025").
- Institution names are given in full official form (e.g. "Université Abou Bekr Belkaïd de Tlemcen"), while repository metadata say "University of Tlemcen". The exact value seen is in `preuve`.
- Dropped Ouargla 39220 (Instagram ads, 2025) as a near-duplicate of Bouira 13396.

## Not reachable
- UMMTO dl.ummto.dz, Mostaganem (502), Oran 2, Djelfa, Médéa, Adrar, El Oued, Ghardaïa, SBA (redirect). Mascara: search returns nothing.
