// Turns CMS files into the data behind /hcc-v28-codes/. Run again when CMS publishes a new payment year:
//   node scripts/build-hcc-data.mjs <mappings.csv> <V28115L3.TXT labels> <V28115H1.TXT hierarchy> <V28_CE_Relative_Factors.csv>
// Downloads: https://www.cms.gov/medicare/payment/medicare-advantage-rates-statistics/risk-adjustment
import { readFileSync, writeFileSync } from 'node:fs';

const [map, labels, hier, factors] = process.argv.slice(2);
const csv = (text) => {
  const rows = [[]]; let cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c; }
    else if (c === '"') quoted = true;
    else if (c === ',' || c === '\n') { rows.at(-1).push(cell.trim()); cell = ''; if (c === '\n') rows.push([]); }
    else if (c !== '\r') cell += c;
  }
  return rows;
};

const hccs = {};
for (const [, n, label] of readFileSync(labels, 'latin1').matchAll(/HCC(\d+)\s*=\s*"([^"]*)"/g)) hccs[n] = { n: +n, label: label.trim(), over: [], codes: [] };
for (const [, n, list] of readFileSync(hier, 'latin1').matchAll(/%SET0\(CC=(\d+)\s*,\s*HIER=%STR\(([^)]*)\)/g)) hccs[n].over = list.split(',').map((x) => +x);
const f = csv(readFileSync(factors, 'utf8').replace(/^\uFEFF/, ''));
const col = f[0].indexOf('COMMUNITY_NA');
for (const r of f) { const m = /^HCC(\d+)$/.exec(r[0]); if (m && hccs[m[1]]) hccs[m[1]].factor = +r[col]; }

const rows = csv(readFileSync(map, 'latin1'));
const head = rows.findIndex((r) => r[0] === 'Diagnosis Code');
const v28 = rows[head].indexOf('CMS-HCC Model Category V28');
const codes = new Map();
for (const r of rows.slice(head + 1)) {
  if (!/^[A-Z]\d/.test(r[0]) || !r[1]) continue;
  const code = r[0].length > 3 ? `${r[0].slice(0, 3)}.${r[0].slice(3)}` : r[0];
  if (!codes.has(code)) codes.set(code, [code, r[1], []]);
  if (r[v28]) { const list = codes.get(code)[2], n = +r[v28]; if (!list.includes(n)) { list.push(n); hccs[n].codes.push([code, r[1]]); } }
}
const all = Object.values(hccs).sort((a, b) => a.n - b.n);
writeFileSync('data/hcc-v28.json', JSON.stringify(all));
writeFileSync('public/data/icd10-v28.json', JSON.stringify([...codes.values()]));
console.log(all.length, 'HCCs,', [...codes.values()].filter((c) => c[2].length).length, 'mapped codes,', all.filter((h) => !h.factor || !h.codes.length).length, 'incomplete');
