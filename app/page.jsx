import Link from 'next/link';
import Intro from '../components/Intro';
import ProjectCard, { Flow, Status, Tags } from '../components/ProjectCard';
import { featured } from '../data/projects';
import { certifications, coding, exploring, internship, publications, site, skills } from '../data/profile';

const ACTIVITY = 'https://raw.githubusercontent.com/Vaishnavi090807/Vaishnavi090807/output';
const Out = ({ href, children, className }) => <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>;

function Section({ id, num, title, children }) {
  return (
    <section id={id} className="section">
      <div className="wrap">
        <header className="heading"><span>{num}</span><h2>{title}</h2></header>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  const [first, second, ...rest] = featured;
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="available"><i />Open to software engineering internships</p>
            <h1>Sabbella<br /><em>Vaishnavi</em></h1>
            <p className="eyebrow">Computer Science Undergraduate · Software Engineer · Backend &amp; AI/ML</p>
            <p className="headline">Engineering reliable software. Exploring intelligent systems. Building solutions that matter.</p>
            <p className="lead">I study Computer Science at Amrita Vishwa Vidyapeetham (class of 2028) and build backend services, local RAG tools and algorithm-driven software in Python, Java, C++ and TypeScript.</p>
            <div className="actions">
              <a className="btn primary" href="#projects">Explore my work</a>
              <a className="btn" href={site.resume} download>Download resume</a>
              <Out className="btn" href={site.linkedin}>LinkedIn</Out>
              <Out className="btn" href={site.github}>GitHub</Out>
            </div>
          </div>
          <Intro />
        </div>
      </section>

      <Section id="about" num="01" title="About">
        <div className="two">
          <p className="big">I like turning concepts into working software, then finding out what it takes to make it reliable.</p>
          <div>
            <p>My foundation is object-oriented programming, data structures and algorithms, the software development life cycle and relational databases. On top of that I build REST APIs, machine learning tools and retrieval-augmented applications.</p>
            <p>I am especially interested in backend architecture, distributed systems and AI-powered applications. At school I served as House Captain, leading my house to win the inter-house competition, and then as School Vice Captain.</p>
          </div>
        </div>
      </Section>

      <Section id="skills" num="02" title="Technical skills">
        <dl className="skills">{skills.map(([g, list]) => <div key={g}><dt>{g}</dt><dd><Tags items={list} /></dd></div>)}</dl>
      </Section>

      <Section id="experience" num="03" title="Experience">
        <div className="two exp">
          <div>
            <h3>{internship.role}</h3>
            <p className="accent">{internship.company}</p>
            <p>{internship.period}<br />{internship.place}</p>
            <Out href={internship.repo}>Internship repository ↗</Out>
          </div>
          <ol className="timeline">{internship.points.map(([t, d]) => <li key={t}><h4>{t}</h4><p>{d}</p></li>)}</ol>
        </div>
      </Section>

      <Section id="projects" num="04" title="Featured projects">
        {[first, second].map((p) => (
          <article key={p.slug} className="feature">
            <div>
              <div className="meta"><span>{p.categories[0]}</span><Status value={p.status} /></div>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <p className="muted">{p.solution}</p>
              <Tags items={p.stack} />
              <p className="role">{p.role}</p>
              <div className="links"><Link href={`/projects/${p.slug}`}>Read case study →</Link><Out href={p.source}>Source ↗</Out></div>
            </div>
            <Flow steps={p.flow} />
          </article>
        ))}
        <div className="grid">{rest.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
        <p className="center"><Link className="btn" href="/projects">Browse the full project archive</Link></p>
      </Section>

      <Section id="education" num="05" title="Education">
        <div className="two">
          <div>
            <h3>Amrita Vishwa Vidyapeetham</h3>
            <p>Bachelor of Technology, Computer Science and Engineering<br />Tamil Nadu, India · Expected June 2028{site.gpa && <><br />GPA {site.gpa}</>}</p>
          </div>
          <Tags items={['Data Structures and Algorithms', 'Object-Oriented Programming', 'Operating Systems', 'Database Management Systems', 'Computer Networks', 'Probability and Statistics', 'Linear Algebra', 'Calculus']} />
        </div>
      </Section>

      <Section id="research" num="06" title="Publications">
        <ol className="papers">
          {publications.map((p) => (
            <li key={p.title}>
              <p className="year">{p.year}<span>{p.status}</span></p>
              <div>
                <h3>{p.title}</h3>
                <p>{p.authors.map((a, i) => <span key={a}>{i > 0 && ', '}{a.startsWith('Sabbella') ? <strong>{a}</strong> : a}</span>)}</p>
                <p className="venue">{p.venue}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="certifications" num="07" title="Professional development">
        <ul className="certs">
          {certifications.map(([org, name, date, url]) => (
            <li key={org + name}><span className="accent">{org}</span><strong>{name}</strong><span className="muted">{date}</span>{url ? <Out href={url}>Credential ↗</Out> : <span />}</li>
          ))}
        </ul>
      </Section>

      <Section id="exploring" num="08" title="Currently exploring">
        <ul className="explore">{exploring.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ul>
      </Section>

      <Section id="activity" num="09" title="GitHub and coding">
        <picture>
          <source media="(max-width: 600px)" srcSet={`${ACTIVITY}/activity-mobile.svg`} />
          <img className="activity" src={`${ACTIVITY}/activity.svg`} width="860" alt="GitHub contributions over the last year and most-used languages" loading="lazy" />
        </picture>
        <div className="actions"><Out className="btn" href={site.github}>GitHub profile ↗</Out>{coding.map(([n, u]) => <Out key={n} className="btn" href={u}>{n} ↗</Out>)}</div>
      </Section>

      <Section id="contact" num="10" title="Let’s build something">
        <p className="big">I’m always interested in meaningful engineering challenges, collaborative projects, and opportunities to build reliable software.</p>
        {site.email && <p><a className="mail" href={`mailto:${site.email}`}>{site.email}</a></p>}
        <div className="actions"><Out className="btn" href={site.linkedin}>LinkedIn ↗</Out><Out className="btn" href={site.github}>GitHub ↗</Out><a className="btn primary" href={site.resume} download>Download resume</a></div>
      </Section>
    </>
  );
}
