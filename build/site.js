const fs = require('fs'), path = require('path'), kit = require('../src/kit'), { all, snippet, react, parts } = require('./lib');
const S = path.join(__dirname, '../dist'), w = (f, s) => { fs.mkdirSync(path.dirname(path.join(S, f)), { recursive: true }); fs.writeFileSync(path.join(S, f), s); };
const ORDER = ['santa', 'naira', 'mercury', 'diamond', 'watcher', 'neon', 'snowglobe', 'jelly', 'fire', 'daynight', 'gingerbread', 'balloon', 'droplets', 'bauble', 'heart', 'dust', 'blackhole', 'silk', 'rain', 'keycap', 'gift', 'bell'];
const items = ORDER.map((id) => all().find((e) => e.id === id)); if (items.length !== all().length || items.includes(undefined)) throw new Error('order list is out of date');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const kb = (f) => { try { const n = fs.statSync(path.join(S, f)).size / 1024; return n > 1000 ? (n / 1024).toFixed(1) + ' MB' : Math.max(1, Math.round(n)) + ' KB'; } catch { return ''; } };
let js = `const TK = {};\n(function () {\n${kit.RUN}\n${kit.TEXTMAP}\n`, css = '';
const data = {}, codes = {};
for (const e of items) {
  const code = snippet(e), jsx = react(e), d = `files/${e.id}/${e.id}`;
  codes[e.id] = { html: code, jsx };
  if (e.frag) js += `TK[${JSON.stringify(e.id)}] = (function () { const FRAG = \`${e.frag}\`; return function (el) { return shade(el, FRAG, ${e.optsCode || JSON.stringify(e.opts || {})}); }; })();\n`;
  else if (e.mount) js += `TK[${JSON.stringify(e.id)}] = (function () { ${e.mount}\nreturn mount; })();\n`;
  css += parts(e).css + '\n';
  data[e.id] = { name: e.name, about: e.about, bg: e.bg, dark: !!e.dark, live: !!e.frag, html: parts(e).html, big: !!e.big, wide: !!e.wide, sizes: Object.fromEntries(['html', 'jsx', 'webp', 'gif', 'mp4'].map((x) => [x, x === 'html' || x === 'jsx' ? Math.round(Buffer.byteLength(codes[e.id][x]) / 1024) + ' KB' : kb(`${d}.${x}`)])) };
}
w('code.json', JSON.stringify(codes)); w('elements.js', js + '})();\n'); w('elements.css', css);
const groups = ['Christmas', 'Icons', 'Buttons', 'Loaders', 'Text and scenes'];
const dl = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2.5v9m0 0 3.6-3.6M9 11.500 5.400 7.900M3 15.200h12"/></svg>';
const card = (e) => `<article class="item${e.big ? ' long' : ''}${e.id === 'santa' ? ' star' : ''}" id="card-${e.id}" data-id="${e.id}" data-group="${e.group}">
<div class="tile${e.dark ? ' dark' : ''}" style="--bg:${e.bg}">${e.frag ? `<img class="still ${e.big ? 's-big' : e.wide ? 's-wide' : 's-sq'}" src="files/${e.id}/still.webp" alt="" width="${e.big ? 480 : e.wide ? 420 : 320}" height="${e.big ? 240 : e.wide ? 280 : 320}" decoding="async">` : ''}<div class="slot">${parts(e).html}</div></div>
<div class="bar"><h2><button type="button" class="name" data-act="view">${esc(e.name)}</button></h2><button type="button" class="btn" data-act="copy">Copy code</button><button type="button" class="btn icon" data-act="download" aria-haspopup="menu" aria-expanded="false" aria-label="Download ${esc(e.name)}">${dl}</button></div>
</article>`;
const ver = require('crypto').createHash('sha256').update(js + css + fs.readFileSync(__dirname + '/site.css') + fs.readFileSync(__dirname + '/site-app.js')).digest('hex').slice(0, 8);
w('index.html', `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Trinkets: animated elements you can copy</title>
<meta name="claude:search" content="Trinkets, a library of 22 animated 3D web elements and components: a waving Santa, gingerbread man, snow globe, gold coin, diamond, liquid metal and jelly buttons, black hole loader, neon sign and more. Browse by group, play with each one, copy its HTML or React code, or download it as GIF, WebP or MP4. Pale grey gallery of large tiles.">
<meta name="description" content="${items.length} animated elements you can copy, from a waving Santa to a liquid metal button. Take the code, the file or the animation.">
<meta name="theme-color" content="#eef1f5">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/gabarito.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css?v=${ver}"><link rel="stylesheet" href="elements.css?v=${ver}">
</head>
<body>
<header class="top">
<a class="mark" href="#">Trinkets</a>
<h1>Small things that <span class="hop" aria-label="move"><i>m</i><i>o</i><i>v</i><i>e</i></span></h1>
<p>${items.length} animated elements made of metal, glass, fire and gingerbread. Play with one, then copy its code or download the animation.</p>
</header>
<nav class="tabs" aria-label="Groups">
<button type="button" aria-pressed="true" data-group="">All</button>${groups.map((g) => `<button type="button" aria-pressed="false" data-group="${g}">${g}</button>`).join('')}
</nav>
<main class="grid" id="grid">
${items.map(card).join('\n')}
</main>
<footer class="end"><p>Made by <a href="https://raynerdtech.ng">RaynerdTech</a></p></footer>
<div class="menu" id="menu" role="menu" hidden></div>
<dialog id="view" aria-labelledby="v-name">
<div class="v-stage" id="v-stage"><div class="v-slot" id="v-slot"></div><div class="swatches" role="group" aria-label="Background"><button type="button" data-bg="own" aria-pressed="true" aria-label="Original background"></button><button type="button" data-bg="#ffffff" aria-pressed="false" aria-label="White background"></button><button type="button" data-bg="#0b0e14" aria-pressed="false" aria-label="Black background"></button></div></div>
<div class="v-side"><button type="button" class="btn icon close" id="v-close" aria-label="Close"><svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="m4 4 10 10M14 4 4 14"/></svg></button>
<h2 id="v-name"></h2><p id="v-about"></p>
<div class="v-tabs" role="tablist"><button type="button" role="tab" id="t-html" aria-selected="true" aria-controls="v-code">HTML</button><button type="button" role="tab" id="t-jsx" aria-selected="false" aria-controls="v-code">React</button></div>
<pre id="v-code" tabindex="0" role="tabpanel"><code></code></pre>
<button type="button" class="btn main" id="v-copy">Copy code</button>
<div class="v-down" id="v-down"></div></div>
</dialog>
<p class="sr" id="say" role="status"></p>
<script>window.V = '${ver}'; window.ITEMS = ${JSON.stringify(data).replace(/</g, '\\u003c')};</script>
<script src="elements.js?v=${ver}"></script><script src="app.js?v=${ver}"></script>
</body>
</html>
`);
w('style.css', fs.readFileSync(__dirname + '/site.css')); w('app.js', fs.readFileSync(__dirname + '/site-app.js'));
w('favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="18" r="11.500" fill="#c4102b"/><path d="M12.500 4.500h7v4h-7z" fill="#e9b64a"/><circle cx="12" cy="14" r="3" fill="#fff" opacity=".75"/></svg>');
console.log(items.length + ' elements built');
