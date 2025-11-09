const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');
const writeGood = require('write-good');

const HTML_FILE = path.resolve(__dirname, 'index.html');

if (!fs.existsSync(HTML_FILE)) {
  console.error('index.html not found in workspace root.');
  process.exit(1);
}

const html = fs.readFileSync(HTML_FILE, 'utf8');
const $ = cheerio.load(html);

// Remove script and style tags so we don't proof code
$('script, style, noscript').remove();

// Helper to build a simple selector-like path for context
function elementPath(elem) {
  if (!elem || !elem.name) return '';
  const parts = [];
  let cur = elem;
  while (cur && cur.type !== 'root') {
    let part = cur.name || '';
    if (cur.attribs) {
      if (cur.attribs.id) part += `#${cur.attribs.id}`;
      else if (cur.attribs.class) part += `.${cur.attribs.class.split(' ').join('.')}`;
    }
    parts.unshift(part);
    cur = cur.parent;
  }
  return parts.join(' > ');
}

const findings = [];

// Extract visible text nodes and run write-good on each text node separately
$('body').find('*').each((i, el) => {
  // skip empty elements
  const text = $(el)
    .contents()
    .filter(function () {
      return this.type === 'text' && this.data && this.data.trim();
    })
    .map(function () {
      return this.data.trim();
    })
    .get()
    .join(' ');

  if (!text) return;

  const suggestions = writeGood(text);
  if (suggestions && suggestions.length) {
    findings.push({
      path: elementPath(el),
      text: text.length > 200 ? text.slice(0, 200) + '...' : text,
      suggestions
    });
  }
});

if (!findings.length) {
  console.log('No suggestions found — your text looks good to write-good.');
  process.exit(0);
}

console.log(`Found ${findings.length} text node(s) with suggestions:\n`);
findings.forEach((f, idx) => {
  console.log(`${idx + 1}) Element: ${f.path || 'body'}\n`);
  console.log(`Text: "${f.text.replace(/\s+/g, ' ')}"\n`);
  f.suggestions.forEach(s => {
    console.log(`  - ${s.reason} (index ${s.index})`);
  });
  console.log('');
});

// Exit with non-zero code when there are suggestions (useful for CI)
process.exit(1);
