'use client';
import { useState } from 'react';
import { cases, choices } from '@/lib/site';

// Visitors make the coder's call on a real-world line, then see the rule.
export default function CodeOrNot() {
  const [n, setN] = useState(0);
  const [said, setSaid] = useState<string | null>(null);
  const c = cases[n];
  const last = n === cases.length - 1;
  return (
    <div className="quiz">
      <div className="quiz-head"><h3>Would you code it?</h3><span>{n + 1} of {cases.length}</span></div>
      <blockquote>{c.line}</blockquote>
      <div className="answers">
        {choices.map((a) => (
          <button key={a} type="button" disabled={said !== null} className={said ? (a === c.answer ? 'right' : a === said ? 'wrong' : '') : ''} onClick={() => setSaid(a)}>{a}</button>
        ))}
      </div>
      <div className="reveal" aria-live="polite">
        {said ? (
          <>
            <p><strong>{said === c.answer ? 'We agree.' : `We would say: ${c.answer.toLowerCase()}.`}</strong> {c.why}</p>
            <button type="button" className="text-btn" onClick={() => { setN(last ? 0 : n + 1); setSaid(null); }}>{last ? 'Start again' : 'Next line'}</button>
          </>
        ) : <p>Outpatient visit, sample text. Pick an answer to see how we would handle it.</p>}
      </div>
    </div>
  );
}
