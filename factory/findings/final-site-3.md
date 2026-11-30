# Findings: final-site, round 3 (/decisions/ re-check), on commit 847ca2f

Instance `fs4` was started with `instance.sh start --commit 847ca2f` and stopped afterwards. I reached /decisions/ from the header nav over HTTP at 1280 and 390, and from disk (`dist/index.html`) at 1280. No horizontal overflow and no console problems (`factory/evidence/final-site-3/decisions-*.png`, `decisions-1280.txt`).

847ca2f also carries the GitHub Pages base change (Base.astro, chemin.mjs, 404.astro). To check it did not break anything, I re-ran the full walk once from disk at 390 and once over HTTP at 1280: home → catalogue → all 100 fiches → every filter → 99 searches. Everything is as in round 2:
- 100 distinct ideas, with sous-domaines adding up to 100;
- 67 existing works + 33 new ideas;
- IA 42, application 46, site web 55, no technology 7, startup 6;
- « darija » finds 78;
- 0 console errors.

The 404 page's links work (`walk-file-390.json`, `walk-http-1280.json`, `404.png`).

## Verified
LIM1: /decisions/ shows D1–D18 in full and readably: headings, « Décision / Pourquoi / Écarté / Constat » and D17's bullet list, at both widths and from disk. Every figure agrees with the site and the Méthode page:
- **D6:** at least 5 per sous-domaine and didactique capped at 12. The site has at least 8 per sous-domaine and 9 in didactique.
- **D7:** at least 70 with technology. The site has 93.
- **D12:** at most 12 didactique. The site has 9.
- **D13:** 67 existing works and 33 new ideas, the same as the filters, the home page and Méthode.
- **D14:** 369 BBA titles, the same figure Méthode gives.
- **D15 (fixed):** « 6 idées … (n° 54, 55, 58, 80, 81, 88) ».
  - This matches the « Projet startup seulement (6) » filter and the startup badges exactly.
  - n° 1, 53 and 92, named as not startup, carry no startup badge, and each has a « site web, livrable ».
- **D17:** every idea whose corpus names a platform carries that platform's type:
  - TikTok (9), Instagram (9) and WhatsApp (3) → Application;
  - Facebook (27) and YouTube (10) → Site web;
  - ChatGPT (12) → IA;
  - no exceptions.

## Failed
None.

## Could not be exercised here
D18 says the site « est publié … à l'adresse https://hamawebdev.github.io/memoire-100-idees/ » in the public repository hamawebdev/memoire-100-idees. At 20:29 on 30 Nov 2026, that address returned GitHub's « Site not found » (HTTP 404), and https://github.com/hamawebdev/memoire-100-idees returned 404. The publication has presumably not happened yet. The sentence should be checked again once the site is pushed; until then D18 states as done something that is not.

## Also noticed
D9 says « La méthode employée est indiquée pour chaque lien ». On the site, the HAL/DUMAS fiches (for example n° 6, 86 and 88) show only « Lien ouvert et vérifié le 30 novembre 2026. », the same as every other fiche. The method (HAL API) is recorded only in the data's `preuve` field, which the site does not show. The owner cannot see where the method is « indiquée ». Either reword D9 (« consignée dans les données ») or show the method on those fiches. This is minor.
