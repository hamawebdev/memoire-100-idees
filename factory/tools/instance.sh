#!/usr/bin/env bash
# instance.sh — start / list / stop separate instances of the site.
#
#   instance.sh start [--commit <rev> | --worktree] [--name <id>]
#       Copies the project (a fixed commit via `git archive`, or the working tree's
#       tracked + untracked-not-ignored files) into factory/tmp/inst-<id>/, installs
#       node_modules (hardlinked from a cache keyed by package-lock.json), builds
#       (`npm run build`, through the slot tool) and serves dist/ on a free port.
#       Prints id, url, dir, file (the file:// entry) and the commit it was built from.
#       Default source: --worktree.
#   instance.sh list
#   instance.sh stop <id>      kills that instance's server and removes its folder.
#
# Any number of instances run side by side; each has its own folder and port.
set -u
SLOT=/home/hamawebdev/.claude/skills/code-factory/scripts/slot
TOOLS="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(git -C "$TOOLS" rev-parse --show-toplevel)"
TMP="$ROOT/factory/tmp"

die() { echo "instance: $*" >&2; exit 1; }

cmd_start() {
  local src=worktree rev="" id=""
  while [ $# -gt 0 ]; do
    case "$1" in
      --commit) src=commit; rev="${2:-}"; shift 2 ;;
      --worktree) src=worktree; shift ;;
      --name) id="${2:-}"; shift 2 ;;
      *) die "unknown option $1" ;;
    esac
  done
  local hash
  if [ "$src" = commit ]; then
    [ -n "$rev" ] || die "--commit needs a revision"
    hash="$(git -C "$ROOT" rev-parse --verify --quiet "$rev^{commit}")" || die "no such commit: $rev"
  else
    hash="$(git -C "$ROOT" rev-parse HEAD)"
  fi
  local short="${hash:0:7}"
  [ -n "$id" ] || id="$([ "$src" = commit ] && echo "$short" || echo wt)-$(date +%H%M%S)-$RANDOM"
  case "$id" in *[!A-Za-z0-9._-]*) die "bad id $id" ;; esac
  local dir="$TMP/inst-$id"
  [ -e "$dir" ] && die "$dir already exists"
  mkdir -p "$dir/.instance"
  local meta="$dir/.instance"

  # 1. copy the source
  if [ "$src" = commit ]; then
    git -C "$ROOT" archive "$hash" | tar -x -C "$dir" || die "git archive failed"
    echo "$hash" > "$meta/commit"
  else
    (cd "$ROOT" && git ls-files -z -c -o --exclude-standard \
      | tar --null --ignore-failed-read -T - -cf - 2>/dev/null) | tar -x -C "$dir" || die "copy of working tree failed"
    echo "$hash+worktree" > "$meta/commit"
  fi
  [ -f "$dir/package.json" ] || die "no package.json in $dir (the site is not there yet at this source)"

  # 2. node_modules: one cache per package-lock.json, hardlinked into each instance
  local lock="$dir/package-lock.json"
  [ -f "$lock" ] || die "no package-lock.json in $dir"
  local key; key="$(sha256sum "$lock" | cut -c1-16)"
  local cache="$TMP/nm-cache/$key"
  mkdir -p "$TMP/nm-cache"
  (
    flock -w 900 9 || exit 1
    # npm skips an optional dependency silently when its download fails (npm/cli#4828),
    # which leaves the bundler without its native binding; so load it before trusting the cache.
    local try ok=""
    for try in 1 2 3; do
      [ -f "$cache/.done" ] && { ok=1; break; }
      rm -rf "$cache"; mkdir -p "$cache"
      cp "$dir/package.json" "$lock" "$cache/"
      (cd "$cache" && "$SLOT" -t 900 -- npm ci --no-audit --no-fund) > "$TMP/nm-cache/$key.log" 2>&1 \
        || { tail -20 "$TMP/nm-cache/$key.log" >&2; continue; }
      if [ ! -d "$cache/node_modules/rolldown" ] \
         || (cd "$cache" && node --input-type=module -e "await import('rolldown')") >> "$TMP/nm-cache/$key.log" 2>&1; then
        touch "$cache/.done"
      else
        echo "instance: native binding missing after npm ci (try $try), reinstalling" >&2
      fi
    done
    [ -n "$ok" ] || [ -f "$cache/.done" ]
  ) 9>"$TMP/nm-cache/$key.lock" || die "npm ci failed (log: $TMP/nm-cache/$key.log)"
  cp -al "$cache/node_modules" "$dir/node_modules" || die "could not link node_modules"

  # 3. build
  if ! (cd "$dir" && "$SLOT" -t 900 -- npm run build) > "$meta/build.log" 2>&1; then
    tail -30 "$meta/build.log" >&2
    die "build failed; log $meta/build.log; remove with: $0 stop $id"
  fi
  [ -f "$dir/dist/index.html" ] || die "build produced no dist/index.html"

  # 4. serve on a free port, detached from the caller
  setsid nohup node "$TOOLS/serve.mjs" "$dir/dist" --portfile "$meta/port" > "$meta/serve.log" 2>&1 < /dev/null &
  echo $! > "$meta/pid"
  for _ in $(seq 1 50); do [ -s "$meta/port" ] && break; sleep 0.1; done
  [ -s "$meta/port" ] || die "server did not start; log $meta/serve.log"
  local url="http://127.0.0.1:$(cat "$meta/port")/"
  echo "$url" > "$meta/url"
  echo "id=$id"
  echo "url=$url"
  echo "dir=$dir"
  echo "file=file://$dir/dist/index.html"
  echo "commit=$(cat "$meta/commit")"
  echo "stop: $0 stop $id"
}

cmd_list() {
  local d
  for d in "$TMP"/inst-*/; do
    [ -d "$d" ] || continue
    local id; id="$(basename "$d")"; id="${id#inst-}"
    local pid; pid="$(cat "$d/.instance/pid" 2>/dev/null)"
    local state=stopped
    [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null && state=running
    echo "$id  $state  $(cat "$d/.instance/url" 2>/dev/null)  $(cat "$d/.instance/commit" 2>/dev/null)"
  done
}

cmd_stop() {
  local id="${1:-}"
  [ -n "$id" ] || die "usage: instance.sh stop <id>"
  case "$id" in *[!A-Za-z0-9._-]*|"") die "bad id $id" ;; esac
  local dir="$TMP/inst-$id"
  [ -d "$dir" ] || die "no instance $id"
  local pid; pid="$(cat "$dir/.instance/pid" 2>/dev/null)"
  if [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null; then
    kill "$pid"; for _ in $(seq 1 20); do kill -0 "$pid" 2>/dev/null || break; sleep 0.1; done
    kill -9 "$pid" 2>/dev/null
  fi
  rm -rf "$dir"
  echo "stopped $id"
}

case "${1:-}" in
  start) shift; cmd_start "$@" ;;
  list) cmd_list ;;
  stop) shift; cmd_stop "$@" ;;
  *) sed -n '2,16p' "$0"; exit 2 ;;
esac
