# rech-france: notes

## State
- Started: HAL API works; theses.fr API and record pages work with curl.
- DUMAS / hal.science record pages and PDFs are behind an anti-bot challenge (Anubis, "Making sure you're not a bot!"); curl gets the challenge, headless Chrome gets "Access Denied". I did not try to defeat it.

## Decisions
- DUMAS records are confirmed through HAL's official search API (api.archives-ouvertes.fr, the machine interface of the same archive, named in PLAN.md as the fallback): the API record whose uri_s is the URL I give shows title, author, institution, year, degree. `preuve` says so explicitly. A human browser passes the challenge; a scripted checker will not.
- theses.fr records are confirmed by fetching the record page itself (title + author present in the served HTML) plus its API record.

## Done / next
(updated as I go)
