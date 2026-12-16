// Writes docs/LAWS.md from src/laws.js, so the document can never disagree with the code. Run: node tools/gen-laws.js
const fs = require('fs'), path = require('path');
const { LAWS } = require('../src/laws.js');
const row = (k, e) => `| ${k} | ${e.v} | ${e.lo === e.hi ? '-' : e.lo + ' - ' + e.hi} | ${e.src} |`;
let md = '# The laws (generated from src/laws.js; do not edit by hand)\n\nConstants of physics, the properties of substances and the rates of the processes that act on them. Values marked "assumption" have no measured source yet; the range is what the evidence allows.\n\n## Physics\n\n| Constant | Value | Range | Source |\n|---|---|---|---|\n';
for (const [k, e] of Object.entries(LAWS.phys)) md += row(k, e) + '\n';
for (const [s, P] of Object.entries(LAWS.subst)) {
  md += `\n## ${s} (${P.state}; family ${P.parent})\n\n| Property | Value | Range | Source |\n|---|---|---|---|\n`;
  for (const [k, e] of Object.entries(P)) if (e && typeof e === 'object') md += row(k, e) + '\n';
}
md += '\n## Process rates\n\n| Rate | Value | Range | Source |\n|---|---|---|---|\n';
for (const [k, e] of Object.entries(LAWS.rate)) md += row(k, e) + '\n';
fs.writeFileSync(path.join(__dirname, '..', 'docs', 'LAWS.md'), md);
console.log('docs/LAWS.md written');
