'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const links = [['About', '/#about'], ['Services', '/#services'], ['Why us', '/#why'], ['Who we support', '/#clients'], ['HCC lookup', '/hcc-v28-codes/']];

export function Logo() {
  return <Link className="logo" href="/"><img src="/images/logo.svg" width={112} height={58} alt="MMR Coding Services" /></Link>;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, []);
  return (
    <header className="top">
      <Logo />
      <button className="btn ghost menu" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="nav" aria-label="Main" className={open ? 'open' : ''} onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}>
        {links.map(([t, href]) => <Link key={href} href={href}>{t}</Link>)}
        <Link className="btn mark" href="/#contact">Book a consultation</Link>
      </nav>
    </header>
  );
}
