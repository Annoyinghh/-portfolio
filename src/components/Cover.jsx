import { useEffect, useRef, useState } from 'react';
import { archiveProjects, cover, experience, featuredProjects, notes, profile, seeking } from '../data/site.js';
import { Arrow, ColorBar, HandArrow, RegMark, Ring } from './Marks.jsx';
import './cover.css';

const sentence = cover.lines.map(line => line.head + line.hand + line.tail + line.stop).join('');
const ticket = [
  ['求职', seeking.role],
  ['地点', seeking.cities],
  ['实习', experience.brief],
  ['作品', featuredProjects.length + archiveProjects.length, '件'],
];
const clamp = value => Math.max(-1, Math.min(1, value));

export default function Cover() {
  const root = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const show = () => setReady(true);
    const timer = setTimeout(show, 1600);
    Promise.all([
      document.fonts.load('900 1em "Proof Song Black"', sentence),
      document.fonts.load('1em "Proof Kai"', sentence),
    ]).then(show, show);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const stage = root.current;
    let x = 0, y = 0, last, frame = 0;

    function settle() {
      x *= .86;
      y *= .86;
      if (Math.abs(x) + Math.abs(y) < .004) x = y = 0;
      stage.style.setProperty('--jx', x.toFixed(3));
      stage.style.setProperty('--jy', y.toFixed(3));
      frame = x || y ? requestAnimationFrame(settle) : 0;
    }

    function slip(event) {
      if (last) {
        x = clamp(x + (event.clientX - last[0]) * .012);
        y = clamp(y + (event.clientY - last[1]) * .012);
      }
      last = [event.clientX, event.clientY];
      frame ||= requestAnimationFrame(settle);
    }

    stage.addEventListener('pointermove', slip);
    return () => {
      stage.removeEventListener('pointermove', slip);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={root} id="top" className="cover" data-ready={ready || undefined}>
      <p className="cover-slug label">
        <span>个人作品集 / PORTFOLIO</span>
        <RegMark />
        <span>{new Date().getFullYear()} / 初校样</span>
      </p>

      <p className="statement">
        <span className="sr-only">{sentence}</span>
        {cover.lines.map((line, index) => {
          const print = line.head + line.tail + line.stop;
          return (
            <span className="line" key={print} style={{ '--i': index }} aria-hidden="true">
              <i className="baseline" />
              <span className="sep sep-c">{print}</span>
              <span className="sep sep-m">{print}</span>
              <span className="sep sep-y">{print}</span>
              <span className="key">
                {line.head}
                <span className="insert">
                  <svg className="hand-stroke" viewBox="0 0 100 260">
                    <path pathLength="1" d="M27 252c8-14 16-31 23-49 7 18 14 34 23 47" />
                    <path pathLength="1" d="M50 203c-2-43 3-93 0-141-1-18-3-32-7-48" />
                  </svg>
                  <span className="insert-text">{line.hand}</span>
                </span>
                {line.circled ? <span className="circled">{line.tail}<Ring /></span> : line.tail}
                {line.stop}
              </span>
            </span>
          );
        })}
      </p>

      <dl className="cover-ticket">
        {ticket.map(([term, value, unit]) => (
          <div key={term} data-now={term === ticket[0][0] || undefined}>
            <dt>{term}</dt>
            <dd>{unit ? <><b className="en">{value}</b> {unit}</> : value}</dd>
          </div>
        ))}
      </dl>

      <div className="cover-foot">
        <h1 className="cover-name">
          {profile.name}
          <span className="sr-only">的个人作品集，正在找{seeking.field}方向的{seeking.role}</span>
          <span className="en" lang="en">{profile.englishName}</span>
        </h1>
        <div className="cover-lede">
          <p>{cover.lede}</p>
          <p className="cover-actions">
            <a className="link" href={profile.resumeUrl} target="_blank" rel="noreferrer">简历 PDF <Arrow dir="up-right" /></a>
            <a className="link" href={`mailto:${profile.emails[0]}`}>写邮件 <Arrow dir="up-right" /></a>
            <a className="link" href={profile.github} target="_blank" rel="noreferrer">GitHub <Arrow dir="up-right" /></a>
          </p>
        </div>
        <a className="cover-next" href="#experience">
          <span className="hand">{notes.next.hand}</span>
          <HandArrow />
        </a>
      </div>

      <p className="cover-base label">
        <ColorBar />
        <span>{profile.school} · {profile.major}</span>
      </p>
    </section>
  );
}
