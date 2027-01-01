'use client';
import { useState } from 'react';
import { anatomy } from '@/lib/site';

export default function CodeAnatomy() {
  const [n, setN] = useState(0);
  const { code, parts } = anatomy[n];
  return (
    <div className="anatomy">
      <div className="pills" role="group" aria-label="Choose a code">
        {anatomy.map((a, i) => <button key={a.code} type="button" aria-pressed={i === n} onClick={() => setN(i)}>{a.code}</button>)}
      </div>
      <ol key={code} aria-label={`Meaning of ${code}`} aria-live="polite">
        {parts.map(([chars, text], i) => (
          <li key={i} style={{ flexGrow: chars.length > 1 ? 1.7 : 1 }}>
            <b>{chars}{i === 0 && <i>.</i>}</b>
            <span>{text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
