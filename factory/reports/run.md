# run (means of seeing) — notes

Done: factory/RUN.md, factory/tools/{instance.sh, serve.mjs, shot.mjs, package.json}. Every command was proven against the site spine (b8439b9). Proof artefacts are in factory/tmp/run-proof/ (gitignored).

Decisions:
- `--commit` uses `git archive` rather than `git worktree add`: it touches nothing in .git, so it is safe beside other agents, and needs no cleanup beyond rm.
- `--worktree` copies tracked + untracked-not-ignored files (git ls-files -co --exclude-standard), so it covers files not yet committed. It never builds at the repo root, where dist/ is shared.
- node_modules is installed once per package-lock hash in factory/tmp/nm-cache and hardlinked into each instance (cp -al). The disk is ext4, so reflinks are not available.
- After npm ci, rolldown's native binding is loaded before the cache is trusted. The first attempt failed, because during the network drop npm silently skipped @rolldown/binding-linux-x64-gnu. It retries up to 3 times.
- The server is a tiny Node static server (serve.mjs), not `astro preview`. It listens on port 0 and writes the port the OS picked, so there is no free-port race. It serves 404.html for missing files.
- shot.mjs treats width <= 500 as a phone (isMobile, hasTouch) and runs with locale fr-FR. Actions run in argument order, and it exits 1 on a failed action.

Next: nothing. The tools need no change as the site's pages land.
