# Plan

Product: 100 mémoire ideas (Master 2, French linguistics, Univ. Bordj Bou Arréridj) researched from real final-year projects, shown on a small static Astro site in French. The ideas are the product; the site serves them.

Skill folder: `/home/hamawebdev/.claude/skills/code-factory` (briefs, `scripts/commit`, `scripts/slot`).
Reach the lead: SendMessage to `main`. One line + a file path.

Web access note: WebFetch is refused by some sites (DUMAS/HAL return "Access Denied"). Fall back to `curl -sL -A "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36" <url>` from Bash, or the site's API (HAL: `https://api.archives-ouvertes.fr/search/?q=...&fl=title_s,authFullName_s,producedDateY_i,uri_s,docType_s`, theses.fr API). Put downloaded files under `factory/tmp/<your name>/`, never run anything from there.

## Contracts

### C1. The idea record (`src/data/ideas.json` = JSON array of exactly 100, sorted by `num`)

```jsonc
{
  "num": 1,                          // 1..100, unique (assigned by the curator)
  "slug": "ascii-kebab-case",        // unique, <= 70 chars
  "titre": "…",                      // French, as on a mémoire cover page (the PROPOSED mémoire)
  "question": "…",                   // French research question / problématique, ends with "?"
  "sousDomaine": "sociolinguistique",// enum C2
  "resume": "…",                     // French, 60–150 words: what the student does and why it matters
  "methode": "…",                    // French, the named method(s), e.g. "analyse de contenu + entretiens semi-directifs"
  "corpus": "…",                     // French, the reachable corpus or field in Algeria (where, how many, how collected)
  "faisabilite": "…",                // French, 1–3 sentences: how one student does it in about a semester
  "langues": ["francais","arabe-algerien"], // enum C3, the languages in play, >=1
  "technologie": [                   // may be [] ; one entry per kind involved
    { "type": "ia" | "application" | "site-web",
      "role": "objet" | "outil" | "livrable",
      "detail": "…" }                // French, one sentence
  ],
  "statut": "existant" | "nouveau",
  "source": null | {                 // REQUIRED when statut = existant, null when nouveau
    "titre": "…", "auteur": "…", "institution": "…", "pays": "Algérie",
    "annee": 2021,
    "type": "memoire-master" | "memoire-licence" | "these" | "memoire-autre",
    "url": "https://…",             // the page that opens the work (repository record or PDF)
    "verifie": "2026-11-30",         // date the link was fetched and matched
    "preuve": "…"                    // not shown on site: what the fetched page showed (title/author/institution/year)
  },
  "angleOuvert": null | "…",         // REQUIRED when existant: French, what the source did NOT do that this mémoire does
  "startup": null | "…",             // French: why it qualifies as a « Un diplôme – Une startup » project, if the rule is confirmed
  "motsCles": ["…", "…"]             // French, 3–6
}
```

For an `existant` idea, `titre`/`question` are the proposed new mémoire (taking the open angle); `source` is the defended work it builds on.

### C2. Sub-field enum (slug → label shown)
- `sociolinguistique` → Sociolinguistique
- `analyse-du-discours` → Analyse du discours
- `pragmatique` → Pragmatique et interactions
- `semiotique` → Sémiotique
- `lexicologie` → Lexicologie, terminologie et néologie
- `linguistique-de-corpus-tal` → Linguistique de corpus et TAL
- `didactique` → Didactique du FLE
- `phonetique` → Phonétique et phonologie
- `syntaxe-semantique` → Syntaxe et sémantique

### C3. Language enum (slug → label)
`francais` Français · `arabe-standard` Arabe standard · `arabe-algerien` Arabe algérien (darija) · `tamazight` Tamazight (kabyle, chaoui, mozabite…) · `anglais` Anglais · `autre` Autre

### C4. Technology labels
type: `ia` IA · `application` Application · `site-web` Site web. role: `objet` objet d'étude · `outil` outil d'analyse · `livrable` livrable du mémoire.

### C5. Candidate files (input to curation)
Research agents and idea writers write `factory/work/candidates/<agent-name>.json`: a JSON array of idea records in C1 shape, with `num: null`. Every `existant` candidate must carry a `source` whose `url` the agent fetched itself and matched (title, author, institution, year) — record what was seen in `preuve`. A candidate whose source was not confirmed is either dropped or written as `nouveau` with `source: null`.

### C6. Site routes (all French, static, no login, no admin, no server code)
- `/` — accueil: totals (100, existants, nouveaux, with IA/app/site), entry links by sous-domaine, statut, technologie; a search box leading to the catalogue.
- `/idees/` — catalogue of all ideas with filters: sous-domaine, statut (existant/nouveau), technologie (IA / application / site web / sans technologie), startup, and a text search (case- and accent-insensitive over titre, question, résumé, méthode, corpus, mots-clés, source titre/auteur). Filters and search combine; state mirrored in the query string (`?sd=&statut=&tech=&q=&startup=`) so links can deep-link. Shows "N idée(s)". Each card: n°, titre, sous-domaine, statut badge (« Travail existant » / « Idée nouvelle »), tech badges, startup badge. Without JS all 100 cards still show.
- `/idees/<num>/` — the full idea: every C1 field shown in French (except `preuve`), the source block with a link that opens the work in a new tab, the « angle resté ouvert », prev/next, back to catalogue.
- `/sous-domaines/` — the 9 sub-fields with counts, each linking to the filtered catalogue.
- `/methode/` — renders `research/RAPPORT.md` (research report: sources and countries covered, Algerian framework).
- `/decisions/` — renders `factory/DECISIONS.md`.
- Header nav on every page: Accueil · Les 100 idées · Sous-domaines · Méthode · Décisions.
- Works at 390 px wide without horizontal scroll.
- Must work both through `npm start` (build + preview server) and by opening `dist/index.html` directly from disk (file://): so relative links, inline scripts (`is:inline`), inline styles, no module scripts, no fetch().

## Parts

| Part | Agent | Paths owned | Rows | Depends on |
|---|---|---|---|---|
| site (spine + UI) | `site` | `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `src/**` except `src/data/ideas.json` after curation, `public/**`, `scripts/**`, `tests/**`, `README.md` | R1c R6 R6a–f REC3c LIM1(page) | contracts |
| means of seeing | `run` | `factory/RUN.md`, `factory/tools/**` | — | contracts (proves against site when it lands) |
| research Algérie Est | `rech-dz-est` | `factory/work/candidates/rech-dz-est.json`, `research/rech-dz-est.md` | R2 REC1 | — |
| research Algérie Centre/Ouest/Sud | `rech-dz-ouest` | same pattern | R2 REC1 | — |
| research Tunisie, Maroc, Liban & Maghreb | `rech-maghreb` | same pattern | R2 REC1 | — |
| research France | `rech-france` | same pattern | R2 REC1 | — |
| research other francophone (Belgique, Suisse, Québec/Canada, Afrique subsaharienne) | `rech-francophonie` | same pattern | R2 REC1 | — |
| Algerian framework | `rech-cadre` | `research/cadre-algerien.md` | R4 REC5 | — |
| new ideas A (socioling., discours, pragmatique, sémiotique) | `idees-a` | `factory/work/candidates/idees-a.json`, `research/idees-a.md` | R5 REC3 REC4 | — |
| new ideas B (lexicologie, corpus/TAL, didactique, phonétique, syntaxe-sémantique) | `idees-b` | `factory/work/candidates/idees-b.json`, `research/idees-b.md` | R5 REC3 REC4 | — |
| curation | `curateur` | `src/data/ideas.json`, `research/RAPPORT.md`, `factory/work/curation.md` | R1 R1b R3 R4 R4b R5 REC2–REC5 R2c | all research + ideas + cadre; validator from `site` |
| link verification (independent) | `verif-liens` | `factory/findings/liens-*.md`, `factory/evidence/R3c/` | R3c REC1 | curation |
| content tester | `test-contenu` | findings | R1 R1b R4 R4b R5 REC2–5 | curation |
| site tester | `test-site` | findings | R1c R3 R6* REC3c LIM1 D1 | site + curation + run |

Spine: the `site` part is itself small; it commits a buildable skeleton with a seed `src/data/ideas.json` (6 obviously-sample records, titles prefixed « [EXEMPLE] ») first, then the pages. The curator replaces the seed.

Shared files: `package.json` and `src/data/ideas.json` have single owners (site, then curateur). The run tools keep their own `factory/tools/package.json` so nobody shares a dependency list. No separate integrator: only two parts write code, on disjoint paths (decision D-equipe).

## Curation targets (for the curator)
- Exactly 100; no two ideas on the same object + same corpus + same method (near-duplicates merged or dropped).
- Each of the 9 sub-fields ≥ 5 ideas; didactique ≤ 12 (the speciality is Linguistique); sociolinguistique and analyse du discours ≤ 20 each.
- Technology (IA / application / site web) in ≥ 70 of 100, each marked; the rest are kept only when strong.
- Languages: tamazight in ≥ 8; arabe-algerien (darija) in ≥ 25; arabe-standard in ≥ 10; every idea involves French.
- Existing works: every confirmed one that is a good fit, aim 35–55; every `existant` has `angleOuvert`.
- Startup marking only if `research/cadre-algerien.md` confirms the rule with a link; mark only ideas whose deliverable is an app/site/AI product with users.
