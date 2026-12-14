'use client';
import { useState } from 'react';
import ProjectCard from './ProjectCard';
import { categories, projects } from '../data/projects';

export default function Archive() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const shown = projects.filter((p) => (cat === 'All' || p.categories.includes(cat)) &&
    [p.title, p.summary, ...p.stack].join(' ').toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <>
      <label className="search"><span>Search projects</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Java, FastAPI, chatbot…" /></label>
      <div className="filters" role="group" aria-label="Category">
        {['All', ...categories].map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <p className="count" aria-live="polite">{shown.length} of {projects.length} projects</p>
      <div className="grid">{shown.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      {!shown.length && <p>Nothing matches. Clear the search or choose another category.</p>}
    </>
  );
}
