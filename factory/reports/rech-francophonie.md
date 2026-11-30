# rech-francophonie: notes

## Status: done (25 candidates, 25 links confirmed)

- `factory/work/candidates/rech-francophonie.json`: 25 C1 records, all `existant`, `num: null`, valid JSON (node JSON.parse OK). Each has a confirmed source and an `angleOuvert`.
- `research/rech-francophonie.md`: report in French (repositories, countries, volumes, 14 trend bullets, failed repositories).
- Commits: dd3a0ae (5), ac570b5 (15), ef596f1 (25), plus the final commit holding the report and these notes.

## How each link was confirmed (all 2026-11-30)
- MatheO (Liège): `https://matheo.uliege.be/handle/2268.2/<id>?mode=full`, read dc.title, dc.creator, dc.publisher, dc.date.issued, collection.
- DIAL.mem (UCLouvain), Papyrus (Montréal), CorpusUL (Laval): DSpace 7 API `/server/api/pid/find?id=<handle>` (title, author, date, degree, grantor), and the handle page (citation_* meta) for several.
- UNIGE: record page `citation_*` meta tags.
- DICAMES: JSPUI record `?mode=full` (author vs advisor checked; first name in result lists is the advisor).
- Final sweep: all 25 `source.url` return HTTP 200 with a browser UA.

## Decisions
- Kept 25 (the spec's upper bound) out of ~30 good matches; dropped the ones that duplicated a sub-field already well covered (crisis discourse, TV reality attitudes, Facebook teacher groups thesis, WhatsApp spelling 2016, YouTube auto-dubbing) to keep the spread across the 9 sub-fields.
- Picked UNIGE's TikTok masculinist thesis over MatheO's similar one, to have Switzerland represented.
- Sources from non-linguistics masters (computer science, communication, translation) are kept when the proposed idea keeps a linguistic method; the institution field names the degree honestly.
- The Yaoundé I ENS work (4755) is typed `memoire-autre` (ENS diploma mémoire, not a master).
- Several ideas mark the same transcription tool (Whisper / automatic subtitles) as `ia/outil`; one "corpus as deliverable" entry was removed because a corpus is not an AI deliverable.
- Topics that could be politically sensitive in Algeria (Hirak neologisms, hate speech) were redirected to safer fields (football supporters' impoliteness).

## Not done / could not reach
- UCAD Dakar bibnum, UNINE LIBRA, UNIL Serval (410), old DIAL URL: no response. UQAM Archipel search returned empty. UNIGE search is JS-only. No Senegal, Côte d'Ivoire or Bénin work confirmed.
