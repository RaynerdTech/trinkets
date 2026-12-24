(function () {
  const $ = (id) => document.getElementById(id), cards = [...document.querySelectorAll('.item')], live = new Map(), seen = new Set();
  const MAX = 12;                                             // browsers allow about 16 WebGL views at once
  let viewing = null, off = null, code = null, tab = 'html';

  /* ---------- keep only what is on screen running ---------- */
  function start(card) {
    const id = card.dataset.id, el = card.querySelector('.slot').firstElementChild, tile = card.querySelector('.tile');
    if (!TK[id]) return live.set(card, function () {});
    const ready = () => tile.classList.add('on'); el.addEventListener('ready', ready, { once: true });
    const stop = TK[id](el); live.set(card, () => { el.removeEventListener('ready', ready); tile.classList.remove('on'); stop(); });
  }
  let queued = 0;
  function sort() {
    queued = 0; const mid = innerHeight / 2;
    const want = viewing ? [] : [...seen].filter((c) => !c.hidden).map((c) => { const r = c.getBoundingClientRect(); return [Math.abs(r.top + r.height / 2 - mid), c]; }).sort((a, b) => a[0] - b[0]).slice(0, MAX).map((a) => a[1]);
    for (const [c, stop] of live) if (!want.includes(c)) { stop(); live.delete(c); }
    line = want.filter((c) => !live.has(c)); next();
  }
  // Start one at a time, so a page full of 3D never stalls while scrolling.
  let line = [], busy = null;
  function next() {
    if (busy) return; const c = line.shift(); if (!c) return; if (live.has(c)) return next();
    const el = c.querySelector('.slot').firstElementChild, go = () => { if (busy !== t) return; clearTimeout(t); busy = null; setTimeout(next, 30); };
    const t = setTimeout(go, TK[c.dataset.id] && ITEMS[c.dataset.id].live ? 2500 : 0); busy = t; el.addEventListener('ready', go, { once: true }); start(c);
  }
  const plan = () => { if (!queued) queued = setTimeout(sort, 90); };
  const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); plan(); }, { rootMargin: '40px 0px' });
  cards.forEach((c) => io.observe(c)); addEventListener('scroll', () => { if (seen.size > MAX) plan(); }, { passive: true });

  /* ---------- groups ---------- */
  document.querySelector('.tabs').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    document.querySelectorAll('.tabs button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    cards.forEach((c) => { c.hidden = b.dataset.group !== '' && c.dataset.group !== b.dataset.group; });
    const y = $('grid').offsetTop - 72; if (scrollY > y) scrollTo({ top: y, behavior: 'instant' }); plan();
  });

  /* ---------- copy ---------- */
  const load = (id, kind) => (code = code || fetch('code.json?v=' + V).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch((e) => { code = null; throw e; })).then((c) => c[id][kind]);
  async function copy(btn, id, kind) {
    const was = 'Copy code';
    try {
      const text = await load(id, kind);
      try { await navigator.clipboard.writeText(text); }
      catch { const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; (viewing ? $('view') : document.body).append(t); t.select(); const ok = document.execCommand('copy'); t.remove(); if (!ok) throw new Error('blocked'); }
      btn.textContent = 'Copied'; btn.classList.add('done'); $('say').textContent = ITEMS[id].name + ' code copied';
    } catch { btn.textContent = 'Try again'; $('say').textContent = 'The code could not be copied'; }
    clearTimeout(btn.t); btn.t = setTimeout(() => { btn.textContent = was; btn.classList.remove('done'); }, 1700);
  }

  /* ---------- download ---------- */
  const KINDS = [['html', 'Code file', 'HTML'], ['jsx', 'React component', 'JSX'], ['webp', 'Transparent animation', 'WebP'], ['gif', 'Animated GIF', 'GIF'], ['mp4', 'Video', 'MP4']];
  const links = (id, role) => KINDS.map(([x, label, f]) => `<a href="${x === 'html' || x === 'jsx' ? '#' + id : `files/${id}/${id}.${x}`}" data-id="${id}" data-kind="${x}" download="${id}.${x}"${role}>${label}<span>${f}, ${ITEMS[id].sizes[x]}</span></a>`).join('');
  // Inside a Claude page, plain download links are blocked, so ask the page to save the file instead.
  const saver = window.claude && window.claude.use ? window.claude.use('downloads') : null;
  const page = (id, c) => `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${ITEMS[id].name}</title>\n<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:${ITEMS[id].bg}}</style>\n</head>\n<body>\n${c}\n</body>\n</html>\n`;
  document.addEventListener('click', async (e) => {
    const a = e.target.closest('a[data-kind]'); if (!a) return; const { id, kind } = a.dataset, made = kind === 'html' || kind === 'jsx';
    if (!made && !saver) return; e.preventDefault();
    const note = a.querySelector('span'), was = note.dataset.was = note.dataset.was || note.textContent, name = `${id}.${kind}`; note.textContent = 'Getting it…';
    try {
      let blob; if (made) { const c = await load(id, kind); blob = new Blob([kind === 'html' ? page(id, c) : c], { type: kind === 'html' ? 'text/html' : 'text/plain' }); }
      else { const r = await fetch(a.getAttribute('href')); if (!r.ok) throw new Error(r.status); blob = await r.blob(); }
      const s = saver && await saver; if (saver && !s) throw new Error('unavailable');
      if (s) await s.save({ filename: name, data: blob }); else { const l = document.createElement('a'); l.href = URL.createObjectURL(blob); l.download = name; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 9000); }
      note.textContent = 'Saved';
    } catch { note.textContent = 'Not saved'; }
    setTimeout(() => { note.textContent = was; }, 1800);
  });
  const menu = $('menu'); let opener = null;
  function shut(back) { if (!opener) return; menu.hidden = true; opener.setAttribute('aria-expanded', 'false'); if (back) opener.focus(); opener = null; }
  function openMenu(btn, id) {
    if (opener === btn) return shut(); shut(); opener = btn; btn.setAttribute('aria-expanded', 'true'); menu.innerHTML = links(id, ' role="menuitem"'); menu.hidden = false;
    const r = btn.getBoundingClientRect(), h = menu.offsetHeight, up = r.bottom + h + 16 > innerHeight && r.top > h + 16;
    menu.style.left = Math.max(12, Math.min(innerWidth - 304, r.right - 292)) + scrollX + 'px'; menu.style.top = (up ? r.top - h - 8 : r.bottom + 8) + scrollY + 'px'; menu.firstElementChild.focus({ preventScroll: true });
  }
  menu.addEventListener('keydown', (e) => { const a = [...menu.children], i = a.indexOf(document.activeElement); if (e.key === 'ArrowDown') { e.preventDefault(); a[(i + 1) % a.length].focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); a[(i + a.length - 1) % a.length].focus(); } });
  menu.addEventListener('click', () => setTimeout(() => shut(true), saver ? 2200 : 0));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(true); });
  addEventListener('pointerdown', (e) => { if (opener && !menu.contains(e.target) && !opener.contains(e.target)) shut(); });

  $('grid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return; const id = b.closest('.item').dataset.id;
    if (b.dataset.act === 'copy') copy(b, id, 'html'); else if (b.dataset.act === 'download') openMenu(b, id); else location.hash = id;
  });
  $('grid').addEventListener('pointerover', (e) => { const b = e.target.closest('[data-act=copy]'); if (b) load(b.closest('.item').dataset.id, 'html').catch(() => {}); });

  /* ---------- the big view ---------- */
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const paint = (s) => esc(s).replace(/(&lt;!--[\s\S]*?--&gt;|&lt;!--[\s\S]*?-->|(?:^|\s)\/\/[^\n]*)|(&lt;\/?[a-zA-Z][\w-]*)|('[^'\n]*'|"[^"\n]*")|\b(const|let|function|return|for|if|else|new|import|export|default|from|float|vec2|vec3|vec4|mat2|int|void|uniform)\b/g, (m, c, t, q, k) => `<span class="${c ? 'c' : t ? 't' : q ? 's' : 'k'}">${m}</span>`);
  async function show() {
    const id = viewing, box = $('v-code').firstElementChild; box.textContent = 'Loading…';
    $('t-html').setAttribute('aria-selected', String(tab === 'html')); $('t-jsx').setAttribute('aria-selected', String(tab === 'jsx'));
    try { const t = await load(id, tab); if (id === viewing) { box.innerHTML = paint(t); $('v-code').scrollTop = 0; } } catch { box.textContent = 'The code did not load. Check your connection and open this again.'; }
  }
  function open(id) {
    const d = ITEMS[id]; viewing = id; shut(); sort();
    $('v-name').textContent = d.name; $('v-about').textContent = d.about; $('v-down').innerHTML = links(id, '');
    const st = $('v-stage'); st.style.setProperty('--bg', d.bg); st.style.setProperty('--own', d.bg); back('own');
    $('v-slot').className = 'v-slot' + (d.big ? ' big' : ''); $('v-slot').innerHTML = d.html; $('view').showModal();
    off = TK[id] ? TK[id]($('v-slot').firstElementChild) : null; show(); document.title = d.name + ', Trinkets';
  }
  function close() { if (!viewing) return; const id = viewing; if (off) off(); off = null; viewing = null; $('v-slot').innerHTML = ''; document.title = 'Trinkets: animated elements you can copy'; if (location.hash) history.replaceState(null, '', location.pathname + location.search); plan(); const n = document.querySelector(`#card-${id} .name`); if (n) n.focus({ preventScroll: true }); }
  function back(v) { document.querySelectorAll('.swatches button').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.bg === v)); if (b.dataset.bg !== 'own') b.style.setProperty('--c', b.dataset.bg); }); $('v-stage').style.setProperty('--bg', v === 'own' ? ITEMS[viewing].bg : v); }
  document.querySelector('.swatches').addEventListener('click', (e) => { if (e.target.dataset.bg) back(e.target.dataset.bg); });
  $('t-html').onclick = () => { tab = 'html'; show(); }; $('t-jsx').onclick = () => { tab = 'jsx'; show(); };
  $('v-copy').onclick = () => copy($('v-copy'), viewing, tab); $('v-close').onclick = () => $('view').close();
  $('view').addEventListener('close', close); $('view').addEventListener('click', (e) => { if (e.target === $('view')) $('view').close(); });
  const route = () => { const id = decodeURIComponent(location.hash.slice(1)); if (ITEMS[id] && id !== viewing) { if ($('view').open) { if (off) off(); $('view').close(); } open(id); } };
  addEventListener('hashchange', route); route();
})();
