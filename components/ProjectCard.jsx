import Link from 'next/link';

export function Status({ value }) {
  return <span className={`status ${value === 'In progress' ? 'wip' : ''}`}>{value}</span>;
}
export function Tags({ items }) {
  return <ul className="tags">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}
export function Flow({ steps }) {
  return <ol className="flow" aria-label="Architecture">{steps.map((s) => <li key={s}>{s}</li>)}</ol>;
}
export default function ProjectCard({ p }) {
  return (
    <article className="card">
      <div className="meta"><span>{p.categories[0]}</span><Status value={p.status} /></div>
      <h3>{p.title}</h3>
      <p>{p.summary}</p>
      {p.image && <img src={p.image} alt={`${p.title} circuit diagram`} width="817" height="681" loading="lazy" />}
      <Tags items={p.stack} />
      <p className="role">{p.role}</p>
      <div className="links">
        {p.problem && <Link href={`/projects/${p.slug}`}>Case study →</Link>}
        {p.source && <a href={p.source} target="_blank" rel="noreferrer">Source ↗</a>}
      </div>
    </article>
  );
}
