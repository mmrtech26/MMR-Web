'use client';
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { notes } from '@/lib/site';

// A sample note whose phrases are wired to the codes they support.
export default function ChartBench() {
  const [tab, setTab] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [wires, setWires] = useState<string[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const { findings } = notes[tab];

  useLayoutEffect(() => {
    const el = box.current!;
    const draw = () => {
      const o = el.getBoundingClientRect();
      const page = el.querySelector('.page')!.getBoundingClientRect();
      const cards = [...el.querySelectorAll('.code')].map((c) => c.getBoundingClientRect());
      // No wires when the codes sit under the note (small screens)
      if (!cards.length || cards[0].left < page.right) return setWires([]);
      setWires([...el.querySelectorAll('mark')].map((m, i) => {
        const r = m.getClientRects()[0], c = cards[i];
        const x1 = page.right - o.left, y1 = r.top + r.height / 2 - o.top, x2 = c.left - o.left, y2 = c.top + c.height / 2 - o.top, mid = (x1 + x2) / 2;
        return `M${x1} ${y1}C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`;
      }));
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    document.fonts?.ready.then(draw);
    return () => ro.disconnect();
  }, [tab]);

  const pick = (i: number) => { setTab(i); setActive(null); };
  const arrows = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    const next = (tab + step + notes.length) % notes.length;
    pick(next);
    document.getElementById(`note-tab-${next}`)?.focus();
  };
  const cls = (i: number, q?: boolean) => [q && 'query', active === i && 'on', active !== null && active !== i && 'dim'].filter(Boolean).join(' ');

  return (
    <div className="bench">
      <div className="bench-head">
        <div className="tabs" role="tablist" aria-label="Sample notes" onKeyDown={arrows}>
          {notes.map((n, i) => (
            <button key={n.tab} id={`note-tab-${i}`} role="tab" type="button" aria-selected={i === tab} aria-controls="note-panel" tabIndex={i === tab ? 0 : -1} onClick={() => pick(i)}>{n.tab}</button>
          ))}
        </div>
        <p>Select a code to see the words behind it</p>
      </div>
      <div className="bench-body" ref={box} id="note-panel" role="tabpanel" aria-labelledby={`note-tab-${tab}`}>
        <article className="page">
          <header><b>Progress note</b><span>Sample, fictional patient</span></header>
          <h2>Assessment and plan</h2>
          <ol>
            {findings.map((f, i) => (
              <li key={f.code} className={cls(i, f.query)} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}>
                {f.before}<mark>{f.phrase}</mark>{f.after}
              </li>
            ))}
          </ol>
        </article>
        <svg className="wires" aria-hidden="true">
          {wires.map((d, i) => <path key={`${tab}-${i}`} d={d} pathLength={1} className={cls(i, findings[i]?.query)} style={{ animationDelay: `${i * 120}ms` }} />)}
        </svg>
        <ul className="codes">
          {findings.map((f, i) => (
            <li key={f.code}>
              <button type="button" className={`code ${cls(i, f.query)}`} aria-pressed={active === i}
                onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} onClick={() => setActive(i)}>
                <code>{f.code}</code>
                <span><strong>{f.label}</strong><em>{f.result}</em></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
