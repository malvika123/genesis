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
// species (needs config.js for the kinds)
{
  const vm = require('vm'), ctx = { module: undefined, globalThis: {} };
  vm.createContext(ctx);
  for (const f of ['config', 'laws']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', f + '.js'), 'utf8').replace(/^(const|let) /gm, 'var '), ctx);
  const K = ctx.LAWS.kinds || {};
  md += '\n## Species (family tree; each inherits its family\'s laws)\n\n| Species | Family | Body kg | Maturity (years) | Lifespan (years) | Hearing low-high Hz |\n|---|---|---|---|---|---|\n';
  for (const [n, k] of Object.entries(K)) md += `| ${n} | ${k.parent} | ${k.mass ? k.mass.v : '-'} | ${k.mat ? k.mat.v : '-'} | ${k.life ? k.life.v : '-'} | ${k.hearing ? k.hearing.lo.v + '-' + k.hearing.hi.v : 'none'} |\n`;
}
md += '\n## Process rates\n\n| Rate | Value | Range | Source |\n|---|---|---|---|\n';
for (const [k, e] of Object.entries(LAWS.rate)) md += row(k, e) + '\n';
if (LAWS.illness) {
  md += '\n## Illnesses (entry 303; each behind its own switch)\n\n| Number | Value | Range | Source |\n|---|---|---|---|\n';
  for (const [k, e] of Object.entries(LAWS.illness)) md += row(k, e) + '\n';
}
fs.writeFileSync(path.join(__dirname, '..', 'docs', 'LAWS.md'), md);
console.log('docs/LAWS.md written');
