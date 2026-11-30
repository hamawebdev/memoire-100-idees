# RUN — how to build, start, drive and capture the site

The product is a static Astro site at the repo root (`npm run build` → `dist/`). There are no users, logins, clock or server-side state. Every command below has been run. Its real output is shown, recorded on 2026-11-30 against the site spine (commit b8439b9, which had only `/` built).

Tools live in `factory/tools/`. Run them from the repo root. Paths contain a space (`/mnt/data/ideas 100`), so quote them.

```
T=factory/tools
SLOT=/home/hamawebdev/.claude/skills/code-factory/scripts/slot
```

## 0. One-time setup of the tools (already done; redo only if `factory/tools/node_modules` is missing)

```
(cd factory/tools && npm install --no-audit --no-fund)   # playwright-core 1.65.1, uses /usr/bin/google-chrome
```

## 1. Install and build: done for you by `instance.sh start`

`instance.sh` copies the source into its own folder, installs `node_modules` and runs `npm run build` (through the slot tool). The `node_modules` folder is installed once per `package-lock.json` into `factory/tmp/nm-cache/<hash>/` and hardlinked into each instance, so a start takes seconds once the cache exists. After installing, it loads rolldown's native binding before trusting the cache. npm silently skips an optional native package when its download fails (npm/cli#4828), and that happened once in this run during the network drop.

Do not run `npm run build` at the repo root to check your work: `dist/` there is shared with everyone. Start an instance from the working tree instead.

## 2. Seed data

The data is `src/data/ideas.json`, a JSON array in the C1 shape (PLAN.md). Until curation, it holds the `site` agent's seed: six records whose titles start with « [EXEMPLE] », covering both statuts and the tech badges. The curator (`curateur`) replaces it with the final 100. An instance shows whichever version its source holds, so to see the final data, start from the curator's commit. The validator is `node scripts/validate-ideas.mjs` (add `--final` for the 100-idea rules).

## 3. Start a separate instance

```
$T/instance.sh start --commit <rev>     # testers/reviewers: a fixed commit, via git archive
$T/instance.sh start --worktree         # builders/fixers: tracked + untracked-not-ignored files of the working tree (default)
$T/instance.sh start ... --name <id>    # optional id; otherwise <short-hash|wt>-<time>-<rand>
```

Each instance gets its own folder `factory/tmp/inst-<id>/` and a free port picked by the OS. Its server is `factory/tools/serve.mjs`, a tiny static server: a directory serves `index.html`, a missing file serves `404.html` with status 404. The server runs detached, so the instance lives until you stop it. Any number can run at once. The logs are in `<dir>/.instance/{build.log,serve.log}`.

Real output (`--worktree`, cold `nm-cache`):
```
$ time factory/tools/instance.sh start --worktree --name proof1
id=proof1
url=http://127.0.0.1:38279/
dir=/mnt/data/ideas 100/factory/tmp/inst-proof1
file=file:///mnt/data/ideas 100/factory/tmp/inst-proof1/dist/index.html
commit=5c75a215de514df677b029832abd7f355c5a06e8+worktree
stop: factory/tools/instance.sh stop proof1
real	0m8.578s
```
Real output, with two started at the same moment (one from a fixed commit, one from the working tree):
```
id=proofc
url=http://127.0.0.1:32987/
dir=/mnt/data/ideas 100/factory/tmp/inst-proofc
file=file:///mnt/data/ideas 100/factory/tmp/inst-proofc/dist/index.html
commit=b8439b9004ff10d1948fe177e7a9b829e06117e1
stop: factory/tools/instance.sh stop proofc
exit 0
id=proof2
url=http://127.0.0.1:36859/
...
commit=b8439b9004ff10d1948fe177e7a9b829e06117e1+worktree
exit 0
$ factory/tools/instance.sh list
proof1  running  http://127.0.0.1:38279/  5c75a215de514df677b029832abd7f355c5a06e8+worktree
proof2  running  http://127.0.0.1:36859/  b8439b9004ff10d1948fe177e7a9b829e06117e1+worktree
proofc  running  http://127.0.0.1:32987/  b8439b9004ff10d1948fe177e7a9b829e06117e1
```
If the build fails, the command prints the end of `build.log`, keeps the folder for inspection and tells you the `stop` command.

## 4 + 5. Drive and capture: `shot.mjs`

```
$SLOT -t 120 -- node $T/shot.mjs <url> <out.png> [--width 390|1280] [--height N] [--viewport-only] [--nojs]
        [--text out.txt] [--html out.html]
        [--click <sel>] [--type <sel>=<text>] [--select <sel>=<value>] [--press <Key>] [--goto <url>] [--wait <ms>]
```
- It runs headless Chrome (`/usr/bin/google-chrome`) with locale fr-FR. A width of 500 or less is a phone (touch, mobile). The screenshot is the full page unless `--viewport-only` is given.
- Actions run in the order given, then the capture is taken. Selectors are Playwright selectors: CSS, `text=Voir les idées`, `role=link[name="Méthode"]`.
- It prints the final URL, title, page size, **horizontal overflow** (yes/no) and every console error/warning, page error, failed request and HTTP status of 400 or more. It exits 1 if the page or an action failed, and still captures what was reached.
- `--nojs` checks the no-JS rule (« Sans JS, les 100 cartes s'affichent »).
- Open the PNG and look at it. The printed checks do not replace looking.

Real outputs:
```
$ node factory/tools/shot.mjs "$U" factory/tmp/run-proof/home-390.png --width 390
url: http://127.0.0.1:38279/
title: Accueil · 100 idées de mémoire
viewport: 390x844 (phone, touch)  page: 390x844
horizontal overflow: no
screenshot: factory/tmp/run-proof/home-390.png
problems (1):
  console.error: Failed to load resource: the server responded with a status of 404 (Not Found) (http://127.0.0.1:38279/favicon.ico)

$ node factory/tools/shot.mjs "$U" factory/tmp/run-proof/click.png --width 390 --click 'text=Voir les idées'
url: http://127.0.0.1:32987/idees/index.html
...
  http 404: http://127.0.0.1:32987/idees/index.html        <- the catalogue was not built yet at b8439b9

$ node factory/tools/shot.mjs "$U" factory/tmp/run-proof/type.png --type 'body=x'
...
  action failed: page.fill: Error: Element is not an <input>, <textarea>, <select> or [contenteditable] ...
exit 1

$ node factory/tools/shot.mjs file://…/form.html form.png --select '#s=b' --type '#q=écrit' --click '#q' --press Enter --text form.txt
problems: none
form.txt: "q=écrit s=b ENTER"
```
A search walk on the catalogue looks like this (selectors are the site's; read the page's HTML with `--html` first):
```
node $T/shot.mjs "${URL}idees/index.html" out.png --width 390 --type 'input[type=search]=sociolinguistique' --wait 300 --text out.txt
```

## The file:// variant

The site must also work when `dist/index.html` is opened directly from disk. Start an instance, then use the `file=` line it printed:
```
$ node factory/tools/shot.mjs "file://$PWD/factory/tmp/inst-proof1/dist/index.html" factory/tmp/run-proof/home-file.png --nojs --text factory/tmp/run-proof/home-file.txt
url: file:///mnt/data/ideas%20100/factory/tmp/inst-proof1/dist/index.html
title: Accueil · 100 idées de mémoire
viewport: 1280x900 (no JS)  page: 1280x900
horizontal overflow: no
problems: none
```
Walk it by clicking, never with `--goto` to a URL you composed. Over file://, a link to a folder (`idees/`) shows a directory listing instead of the page, so the site's links must point at `…/index.html`. The spine's links do (`./idees/index.html`). The query string survives on file:// URLs, so filter deep links can be checked the same way. Without a server, `favicon.ico` and other absolute `/…` paths fail. They show up as `requestfailed: file:///…` lines.

## 6. Stop

```
$ for i in proof1 proof2 proofc; do factory/tools/instance.sh stop $i; done
stopped proof1
stopped proof2
stopped proofc
$ curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:32987/
000                      # server gone
$ pgrep -af serve.mjs    # nothing
```
Stop only the instances you started. Put your evidence under `factory/evidence/<row>/`, not inside the instance folder, because `stop` deletes that folder.

## What this machine cannot show

- A real phone or mobile Safari: the phone check is Chrome at 390×844 with touch emulation.
- Browsers other than Chrome (Firefox, Safari): only Chrome is installed for headless use.
- Opening the site by double-click in the owner's own file manager or browser on Windows: the file:// check is headless Chrome on Linux.
