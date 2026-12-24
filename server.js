// Serves dist/. No dependencies.
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const PORT = Number(process.env.PORT) || 3000, dist = path.join(__dirname, 'dist');
const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp', gif: 'image/gif', mp4: 'video/mp4', woff2: 'font/woff2' };
const files = new Map();
(function walk(d) { if (fs.existsSync(d)) for (const f of fs.readdirSync(d)) { const p = path.join(d, f), s = fs.statSync(p); if (s.isDirectory()) walk(p); else files.set('/' + path.relative(dist, p).split(path.sep).join('/'), { p, size: s.size, ext: f.split('.').pop() }); } })(dist);
if (!files.has('/index.html')) { console.error('[start] dist/ is missing. Run npm run build first.'); process.exit(1); }
for (const f of files.values()) if (['html', 'css', 'js', 'json', 'svg'].includes(f.ext)) { const b = fs.readFileSync(f.p); f.raw = b; f.br = zlib.brotliCompressSync(b, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9 } }); }

const server = http.createServer((req, res) => {
  const [url, query] = req.url.split('?');
  if (url === '/health') { res.writeHead(200); return res.end('ok'); }
  let f; try { f = files.get(url === '/' ? '/index.html' : decodeURIComponent(url)); } catch { /* bad address */ }
  if (!f || (req.method !== 'GET' && req.method !== 'HEAD')) { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('Nothing on this shelf.'); }
  const h = { 'content-type': TYPES[f.ext] || 'application/octet-stream', 'cache-control': f.ext === 'html' ? 'no-cache' : query || f.ext === 'woff2' ? 'public, max-age=31536000, immutable' : 'public, max-age=86400', 'x-content-type-options': 'nosniff' };
  if (f.raw) {
    const br = /\bbr\b/.test(req.headers['accept-encoding'] || ''), b = br ? f.br : f.raw; if (br) h['content-encoding'] = 'br';
    res.writeHead(200, { ...h, vary: 'accept-encoding', 'content-length': b.length }); return res.end(req.method === 'HEAD' ? undefined : b);
  }
  const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || ''); let a = 0, z = f.size - 1, code = 200;
  if (r && (r[1] || r[2])) { if (r[1]) { a = +r[1]; if (r[2]) z = Math.min(z, +r[2]); } else a = Math.max(0, f.size - r[2]); if (a > z) { res.writeHead(416, { 'content-range': `bytes */${f.size}` }); return res.end(); } code = 206; h['content-range'] = `bytes ${a}-${z}/${f.size}`; }
  res.writeHead(code, { ...h, 'accept-ranges': 'bytes', 'content-length': z - a + 1 });
  if (req.method === 'HEAD') return res.end(); const s = fs.createReadStream(f.p, { start: a, end: z }); s.on('error', () => res.destroy()); s.pipe(res);
});
server.listen(PORT, '0.0.0.0', () => console.log(`[start] ${files.size} files ready on port ${PORT}`));
for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => { server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 5000).unref(); });
