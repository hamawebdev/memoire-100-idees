# Part spec: means of seeing — agent `run`

Read references/real-use.md in the skill folder: it is your specification. Product = static Astro site at the repo root (built by agent `site`; may not exist yet in the first minutes — write against the contract and prove once it lands).
Write `factory/RUN.md` and scripts under `factory/tools/` (own `factory/tools/package.json` with `playwright-core`; Chrome at /usr/bin/google-chrome, use `channel: 'chrome'` or `executablePath`):
- `factory/tools/instance.sh start [--commit <hash>|--worktree]` → for a commit: `git worktree add` (or `git archive`) into `factory/tmp/inst-<id>/`, `npm ci`, build, serve `dist/` on a free port (`astro preview --port` or a tiny static server), print URL, id, folder; `instance.sh stop <id>` kills it and removes the folder. Many at once.
- `factory/tools/shot.mjs <url> <out.png> [--width 390|1280] [--text out.txt] [--click selector] [--type selector=value]`: headless screenshot + visible text + console errors.
- A short recipe for checking the file:// variant (open `<instance folder>/dist/index.html`).
- Seeding = the data file `src/data/ideas.json`; note that the curator replaces the seed.
Prove each command by running it (through the slot tool) and put the real output in RUN.md. Commit with the commit tool. Report to the lead.
