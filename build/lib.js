const fs = require('fs'), path = require('path'), kit = require('../src/kit');
const files = ['christmas', 'icons', 'buttons', 'loaders', 'text'];
exports.all = () => files.filter((f) => fs.existsSync(path.join(__dirname, '../src', f + '.js'))).flatMap((f) => require('../src/' + f));
const tidy = (s) => s.replace(/\n{2,}/g, '\n').trim();
const pascal = (s) => s.replace(/(^|-)(\w)/g, (_, a, b) => b.toUpperCase());
// The script part shared by the HTML and React versions: a mount(el) that returns a cleanup.
const mount = (e) => e.frag
  ? `${kit.RUN}\n\n${e.text ? kit.TEXTMAP + '\n\n' : ''}const FRAG = \`${tidy(e.frag)}\`;\n\nfunction mount(el) {\n  return shade(el, FRAG, ${e.optsCode || JSON.stringify(e.opts || {})});\n}`
  : e.mount ? tidy(e.mount) : '';
const cls = (e) => 'tk-' + e.id;
const html = (e) => e.html || `<div class="${cls(e)}" role="img" aria-label="${e.name}"></div>`;
const css = (e) => tidy(e.css || `.${cls(e)}{position:relative;width:320px;height:320px;cursor:pointer}`);
exports.snippet = (e) => `<!-- ${e.name}, from Trinkets -->\n${html(e)}\n\n<style>\n${css(e)}\n</style>` + (mount(e) ? `\n\n<script>\n(function () {\n${mount(e)}\n\ndocument.querySelectorAll('.${cls(e)}').forEach(mount);\n})();\n</script>\n` : '\n');
exports.react = (e) => {
  const jsx = html(e).replace(/class=/g, 'className=').replace(/tabindex=/g, 'tabIndex=').replace(/stroke-(width|linecap|linejoin)=/g, (_, k) => 'stroke' + k[0].toUpperCase() + k.slice(1) + '=').replace(/ style="([^"]*)"/g, (_, s) => ' style={{' + s.split(';').filter(Boolean).map((d) => { const [k, ...v] = d.split(':'); return (k.startsWith('--') ? `'${k.trim()}'` : k.trim().replace(/-(\w)/g, (_, c) => c.toUpperCase())) + `: '${v.join(':').trim()}'`; }).join(', ') + '}}').replace(/^<(\w+)/, mount(e) ? '<$1 ref={ref}' : '<$1');
  const m = mount(e);
  return `// ${e.name}, from Trinkets\n${m ? "import { useEffect, useRef } from 'react';\n\n" + m + '\n\n' : ''}const CSS = \`${css(e).replace(/\\/g, '\\\\')}\`;\n\nexport default function ${pascal(e.id)}() {\n${m ? '  const ref = useRef(null);\n  useEffect(() => mount(ref.current), []);\n' : ''}  return (\n    <>\n      <style>{CSS}</style>\n      ${jsx}\n    </>\n  );\n}\n`;
};
exports.parts = (e) => ({ html: html(e), css: css(e), js: mount(e) });
