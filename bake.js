/* Writes the sidebar from app.js into every page, and shows the first tab by default,
   so pages still read correctly when opened as a file with scripts off.
   Run after changing NAV in app.js:  node bake.js */
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const app = fs.readFileSync(path.join(dir, 'app.js'), 'utf8');
const start = app.indexOf('  var NAV = [');
const end = app.indexOf('side.innerHTML = html;') + 'side.innerHTML = html;'.length;
const buildSrc = app.slice(start, end) + '\n  }\n  return side.innerHTML;';

const SIDE_RE = /(<nav id="side" class="side" aria-label="CMS">)[\s\S]*?(<\/nav>)/;

for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.html'))) {
  const p = path.join(dir, file);
  let html = fs.readFileSync(p, 'utf8');
  const before = html;
  const active = (html.match(/<body[^>]*data-active="([^"]*)"/) || [])[1] || '';
  if (SIDE_RE.test(html)) {
    const side = {};
    const document = { getElementById: () => side, body: { getAttribute: () => active } };
    const sideHtml = new Function('document', buildSrc)(document);
    html = html.replace(SIDE_RE, (_, a, b) => a + sideHtml + b);
  }
  // first tab of each tab bar selected, its panel visible
  html = html.replace(/(<div class="tabs" role="tablist"[^>]*>)<button type="button" role="tab"([^>]*?)aria-selected="false">/g,
    (_, a, b) => a + '<button type="button" role="tab"' + b + 'aria-selected="true">');
  html = html.replace(/(<div role="tabpanel" id="panel-[^"]+" aria-labelledby="tab-[^"]+") hidden>/, '$1>');
  if (html !== before) { fs.writeFileSync(p, html); console.log('baked', file); }
}
