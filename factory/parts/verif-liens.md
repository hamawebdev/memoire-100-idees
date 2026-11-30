# Part spec: link verification — independent tester `verif-liens`

Rows R3c and REC1. You did not do the research. For EVERY idea in `src/data/ideas.json` with `statut: "existant"`:
open `source.url` yourself (WebFetch; if refused, curl with a browser user agent as factory/PLAN.md says; if it is a PDF, extract its first pages' text with `pdftotext` if available or read it) and check that what opens is the work named: title, author, institution, year. Also open the same link from the running site's idea page (find the link on /idees/<num>/ in an instance per factory/RUN.md, check its href equals source.url and it has target=_blank) for at least 10 ideas spread over the list.
Write `factory/findings/liens-<round>.md` in the tester shape: Verified (num: one line with what you saw), Failed (num: what does not match / does not open, with evidence), Could not be exercised (num: e.g. site timed out from here; try 3 times over a few minutes before giving up). Save raw fetched evidence under `factory/evidence/R3c/<num>.txt` (first ~40 lines of what you saw).
Also look at every `nouveau` idea that mentions a defended work in its text: there must be none citing a specific mémoire without a source.
Fix nothing. Report to the lead: verified / failed / not exercised counts + path.

Note (lead): DUMAS / hal.science pages serve an anti-bot challenge to automated clients. For those URLs, confirm via the official HAL API (e.g. `https://api.archives-ouvertes.fr/search/?q=uri_s:"<url>"&fl=title_s,authFullName_s,producedDateY_i,uri_s,docType_s,authIdHasStructure_fs` or by halId_s), and also record what a plain fetch returned. Mark these "verified via HAL API" — that counts as verified for the identity of the work; note them separately in the counts.
