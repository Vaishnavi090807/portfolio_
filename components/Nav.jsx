'use client';
import { useState } from 'react';
import Link from 'next/link';
import { site } from '../data/profile';

const links = [['About', '/#about'], ['Experience', '/#experience'], ['Projects', '/#projects'], ['Research', '/#research'], ['Archive', '/projects'], ['Contact', '/#contact']];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap nav-row">
        <Link href="/" className="mark" onClick={() => setOpen(false)}>SV<span>.</span></Link>
        <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="menu" className={open ? 'open' : ''}>
          {links.map(([t, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{t}</Link>)}
          <a className="btn small" href={site.resume} download>Resume</a>
        </nav>
      </div>
    </header>
  );
}
