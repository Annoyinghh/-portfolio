import { projects } from '../data/site.js';
import Reveal from './Reveal.jsx';

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="sec-label"># projects</p>
          <h2 className="sec-title">Things I have built</h2>
          <p className="sec-desc">
            A mix of AI agents, full-stack apps and automation tools — from phone-controlled
            system repair to memory systems for AI agents.
          </p>
        </Reveal>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <Reveal as="article" key={p.repo} className="card">
              <div className="card-top">
                <h3 className="card-name">{p.name}</h3>
                <div className="card-badges">
                  <span className="badge lang">{p.language}</span>
                  {p.private && <span className="badge priv">private</span>}
                </div>
              </div>
              <p className="card-desc">{p.summary}</p>
              <div className="card-stack">
                {p.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
              <div className="card-links">
                <a href={p.url} target="_blank" rel="noreferrer">
                  ↗ github
                </a>
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer">
                    ↗ demo
                  </a>
                )}
              </div>
              <div className="card-meta">
                {String(i + 1).padStart(2, '0')} · {p.repo}
                {p.stars != null && ` · ★ ${p.stars}`}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
