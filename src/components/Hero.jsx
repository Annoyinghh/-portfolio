import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/site.js';

// 终端窗口：逐行"打印"内容（reduced-motion 下由 CSS 直接显示）
const LINES = [
  { parts: [{ t: 'whoami', c: 'k' }] },
  { parts: [{ t: 'Zixuan Xue — ', c: 's' }, { t: 'CS student, full-stack & AI builder', c: 'd' }] },
  { parts: [{ t: 'echo $MISSION', c: 'k' }] },
  { parts: [{ t: '"taking systems apart to see the logic under the hood."', c: 's' }] },
  { parts: [{ t: 'ls ./featured', c: 'k' }] },
  { parts: [{ t: 'ai-agents   devops-tools   full-stack   survey-automation', c: 'd' }] },
  { parts: [{ t: 'status', c: 'k' }] },
  { parts: [{ t: '● ', c: 'ok' }, { t: 'online — building things', c: 'd' }], cursor: true },
];

function Term() {
  const [shown, setShown] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    // 尊重 prefers-reduced-motion：直接显示全部行
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(LINES.length);
      return;
    }
    let i = 0;
    const step = () => {
      i += 1;
      setShown(i);
      if (i < LINES.length) timer.current = setTimeout(step, 380);
    };
    timer.current = setTimeout(step, 500);
    return () => clearTimeout(timer.current);
  }, []);

  return (
    <div className="term" role="img" aria-label="Terminal intro: whoami Zixuan Xue, status online — taking systems apart to see the logic under the hood.">
      <div className="term-bar">
        <span className="term-dot r" />
        <span className="term-dot y" />
        <span className="term-dot g" />
        <span className="term-title">zixuan@portfolio: ~</span>
      </div>
      <div className="term-body" aria-hidden="true">
        {LINES.map((line, idx) => (
          <div
            key={idx}
            className="ln"
            style={{ visibility: idx < shown ? 'visible' : 'hidden' }}
          >
            {idx === 0 ? <span className="p">$ </span> : null}
            {line.parts.map((p, j) => (
              <span key={j} className={p.c === 'k' ? 'k' : p.c === 'ok' ? 'k' : p.c === 's' ? 's' : 'd'}>
                {p.t}
              </span>
            ))}
            {line.cursor && <span className="term-cursor" aria-hidden="true" />}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-inner">
        <p className="hero-eyebrow">// {profile.role}</p>
        <h1 className="hero-title">
          {profile.name}
          <br />
          <span className="dim">@{profile.handle}</span>
        </h1>
        <p className="hero-role">{profile.tagline}</p>
        <Term />
      </div>
    </section>
  );
}
