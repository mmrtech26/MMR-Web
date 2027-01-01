'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type Row = [code: string, text: string, hccs: number[]];
const MAX = 30;

export default function CodeLookup() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState('');
  useEffect(() => {
    fetch('/data/icd10-v28.json').then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then(setRows, () => setFailed(true));
  }, []);

  const term = q.trim().toLowerCase();
  const code = term.replace(/[.\s]/g, '');
  const words = term.split(/\s+/);
  const hits = rows && term.length > 1
    ? rows.filter(([c, t]) => (/^[a-z]\d/.test(code) ? c.toLowerCase().replace('.', '').startsWith(code) : words.every((w) => t.toLowerCase().includes(w))))
    : [];

  return (
    <div className="lookup">
      <label htmlFor="code-search">Search by ICD-10-CM code or condition</label>
      <input id="code-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="E11.22 or heart failure" autoComplete="off" spellCheck={false} />
      <p role="status">
        {failed ? 'The code list did not load. Please refresh the page.'
          : term.length < 2 ? 'Type at least two characters.'
          : !rows ? 'Loading codes…'
          : !hits.length ? 'No match in the CMS file. The code may not count in any CMS risk model, or it may be mistyped.'
          : hits.length > MAX ? `Showing ${MAX} of ${hits.length.toLocaleString('en-US')} matches. Add more detail to narrow it down.`
          : `${hits.length} ${hits.length === 1 ? 'match' : 'matches'}`}
      </p>
      {hits.length > 0 && (
        <ul>
          {hits.slice(0, MAX).map(([c, t, h]) => (
            <li key={c}><code>{c}</code><span>{t}</span><span>{h.length ? h.map((n) => <Link key={n} href={`/hcc-v28-codes/hcc-${n}/`}>HCC {n}</Link>) : 'No V28 HCC'}</span></li>
          ))}
        </ul>
      )}
    </div>
  );
}
