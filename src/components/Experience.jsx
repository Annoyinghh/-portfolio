import { experience } from '../data/site.js';
import Reveal from './Reveal.jsx';

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="sec-label"># experience</p>
          <h2 className="sec-title">Where I have been</h2>
        </Reveal>

        <div className="timeline">
          {experience.map((e, i) => (
            <Reveal as="div" key={i} className="tl-item">
              <div className="tl-period">{e.period}</div>
              <h3 className="tl-title">{e.title}</h3>
              <div className="tl-org">{e.org}</div>
              <p className="tl-desc">{e.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
