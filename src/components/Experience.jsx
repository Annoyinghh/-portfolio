import { awards, certificates, education, experience, pageNumber } from '../data/site.js';
import './experience.css';

function Fix({ label, before, hand, order }) {
  return (
    <div className="fix" style={{ '--d': `${.3 + order * .35}s` }}>
      <dt className="label">{label}</dt>
      <dd>
        {before && (
          <s className="fix-before">
            {before}
            <svg className="hand-stroke" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1" d="M2 13C22 7 38 15 58 9 74 5 88 11 98 6" />
            </svg>
          </s>
        )}
        {before && <span className="sr-only">改为</span>}
        <strong className="fix-after hand">{hand}</strong>
      </dd>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section sheet" aria-labelledby="experience-title">
      <header className="section-head">
        <p className="label"><span>EXPERIENCE</span><span>P. {pageNumber('experience')}</span></p>
        <h2 id="experience-title" data-reveal="register">经历<span className="en" lang="en">Experience</span></h2>
        <p>{experience.summary}</p>
      </header>

      {experience.roles.map(({ name, tag, role, period, items }) => (
        <div key={name} className="exp-grid exp-role">
          <header className="exp-side exp-company">
            <p className="label">{tag} · {period}</p>
            <h3>{name}</h3>
            <p>{role}</p>
          </header>
          <ol className="exp-main exp-items">
            {items.map(({ title, how, fixes }) => (
              <li key={title} className="exp-item" data-reveal data-plain={!fixes.length || undefined}>
                <div>
                  <h4>{title}</h4>
                  <p>{how}</p>
                </div>
                {fixes.length > 0 && (
                  <dl className="fixes">
                    {fixes.map((fix, order) => <Fix key={fix.label} order={order} {...fix} />)}
                  </dl>
                )}
              </li>
            ))}
          </ol>
        </div>
      ))}

      <div className="exp-grid exp-more">
        <div className="exp-side">
          <h3 className="label">教育</h3>
          <ul className="exp-list">
            {education.map(({ name, degree, period, note }) => (
              <li key={name} className="edu" data-reveal>
                <h4>{name}</h4>
                <p className="label">{degree} · {period}</p>
                <p>{note}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="exp-main">
          <h3 className="label">竞赛与证书</h3>
          <ul className="exp-list">
            {awards.map(({ year, contest, level }, index) => (
              <li key={contest} className="award" data-reveal style={{ '--d': `${index * 60}ms` }}>
                <span className="en">{year}</span>
                <span>{contest}</span>
                <b>{level}</b>
              </li>
            ))}
            <li className="award" data-reveal style={{ '--d': `${awards.length * 60}ms` }}>
              <span className="label">证书</span>
              <span>{certificates.join(' · ')}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
