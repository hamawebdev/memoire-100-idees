#!/usr/bin/env node
// serve.mjs — tiny static server for a built site.
//   node serve.mjs <dir> [--port N] [--portfile <file>]
// Port 0 (default) lets the OS pick a free port; the chosen port is printed and,
// with --portfile, written to that file. Directories serve index.html; a directory
// path without a trailing slash redirects to it; anything missing serves 404.html
// (status 404) when the site has one.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const root = path.resolve(args[0] || '.');
const opt = (name, dflt) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : dflt; };
const port = Number(opt('--port', 0));
const portfile = opt('--portfile', null);

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.pdf': 'application/pdf',
};

function send(res, status, file) {
  res.writeHead(status, { 'content-type': types[path.extname(file).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer((req, res) => {
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end(); return; }
  const file = path.join(root, rel);
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  let st = null;
  try { st = fs.statSync(file); } catch {}
  if (st && st.isDirectory()) {
    if (!rel.endsWith('/')) { res.writeHead(301, { location: rel + '/' + (new URL(req.url, 'http://x').search) }).end(); return; }
    const idx = path.join(file, 'index.html');
    if (fs.existsSync(idx)) return send(res, 200, idx);
    st = null;
  }
  if (st && st.isFile()) return send(res, 200, file);
  const nf = path.join(root, '404.html');
  if (fs.existsSync(nf)) return send(res, 404, nf);
  res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('404 Not Found\n');
});

server.listen(port, '127.0.0.1', () => {
  const p = server.address().port;
  if (portfile) fs.writeFileSync(portfile, String(p));
  console.log(`serving ${root} at http://127.0.0.1:${p}/`);
});
