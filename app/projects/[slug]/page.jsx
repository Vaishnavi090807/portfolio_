import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Flow, Status, Tags } from '../../../components/ProjectCard';
import { caseStudies } from '../../../data/projects';

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));
const find = async (params) => { const { slug } = await params; return caseStudies.find((p) => p.slug === slug); };

export async function generateMetadata({ params }) {
  const p = await find(params);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/projects/${p.slug}` } } : {};
}

export default async function CaseStudy({ params }) {
  const p = await find(params);
  if (!p) notFound();
  const next = caseStudies[(caseStudies.indexOf(p) + 1) % caseStudies.length];
  return (
    <article className="wrap page study">
      <Link href="/projects" className="back">← All projects</Link>
      <div className="meta"><span>{p.categories.join(' · ')}</span><Status value={p.status} /></div>
      <h1>{p.title}</h1>
      <p className="lead">{p.summary}</p>
      <p className="role">{p.role}</p>
      {p.source && <a className="btn" href={p.source} target="_blank" rel="noreferrer">View source ↗</a>}
      <section><h2>Problem</h2><p>{p.problem}</p></section>
      <section><h2>Solution</h2><p>{p.solution}</p></section>
      <section><h2>Architecture</h2><Flow steps={p.flow} /></section>
      <section><h2>Engineering decisions</h2><ul>{p.decisions.map((d) => <li key={d}>{d}</li>)}</ul></section>
      <section><h2>{p.featuresLabel || 'Features'}</h2><ul>{p.features.map((d) => <li key={d}>{d}</li>)}</ul></section>
      {p.evaluation && <section><h2>Evaluation</h2><p>{p.evaluation}</p></section>}
      <section><h2>Technologies</h2><Tags items={p.stack} /></section>
      <Link href={`/projects/${next.slug}`} className="next">Next case study: {next.title} →</Link>
    </article>
  );
}
