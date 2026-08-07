import { contact } from '../data/site.js';
import Reveal from './Reveal.jsx';

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="sec-label"># contact</p>
          <h2 className="sec-title">Let’s talk</h2>
          <p className="sec-desc">
            Open to internships, collaborations, or just a chat about building things.
          </p>
        </Reveal>

        <div className="contact-grid">
          {contact.links.map((l) => (
            <a key={l.label} className="contact-card" href={l.href} target="_blank" rel="noreferrer">
              <span className="k">{l.label}</span>
              <span className="v">{l.href.replace(/^mailto:/, '')}</span>
            </a>
          ))}
          <Reveal as="div" className="contact-card">
            <span className="k">location</span>
            <span className="v">{contact.location}</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
