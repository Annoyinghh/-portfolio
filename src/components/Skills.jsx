import { skills } from '../data/site.js';
import Reveal from './Reveal.jsx';

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="sec-label"># skills</p>
          <h2 className="sec-title">The toolbelt</h2>
          <p className="sec-desc">
            Picked up across real projects — not a wishlist. Organized by where they get used.
          </p>
        </Reveal>

        <div className="skills-list">
          {skills.map((g, i) => (
            <Reveal key={g.category} className="skill-group">
              <div className="skill-cat">
                {String(i + 1).padStart(2, '0')} — {g.category}
              </div>
              <div className="skill-items">
                {g.items.map((s) => (
                  <span key={s} className="skill-tag">
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
