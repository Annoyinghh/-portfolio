import { useEffect, useRef, useState } from 'react';
import { archiveProjects, featuredProjects, notes, pageNumber } from '../data/site.js';
import { projectShots } from '../data/projectShots.js';
import { Arrow, CropMarks, HandArrow, Ring } from './Marks.jsx';
import './works.css';

const two = number => String(number).padStart(2, '0');

function Plate({ shot, as: Tag = 'span', ...props }) {
  return (
    <Tag className="plate" style={{ '--ar': shot.width / shot.height, backgroundImage: `url("${shot.preview}")` }} {...props}>
      <img key={shot.src} src={shot.src} alt={shot.alt} width={shot.width} height={shot.height}
        loading="lazy" decoding="async" />
      <CropMarks />
    </Tag>
  );
}

export function Contents() {
  const [active, setActive] = useState(0);
  const project = featuredProjects[active];

  return (
    <section id="works" className="section sheet" aria-labelledby="contents-title">
      <header className="section-head">
        <p className="label"><span>CONTENTS</span><span>P. {pageNumber('works')}</span></p>
        <h2 id="contents-title" data-reveal="register">目录<span className="en" lang="en">Contents</span></h2>
        <p>精选 {featuredProjects.length} 件作品，每件按问题、取舍和交付三段记录。</p>
      </header>
      <div className="toc-grid">
        <div>
          <ol className="toc">
            {featuredProjects.map((item, index) => (
              <li key={item.id} data-reveal style={{ '--d': `${index * 70}ms` }}>
                <a href={`#${item.id}`} data-active={active === index || undefined}
                  onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)}>
                  <span className="toc-no en">{two(index + 1)}</span>
                  <span className="toc-name">{item.name}</span>
                  <span className="toc-category label">{item.category}</span>
                  <span className="toc-headline">{item.headline}</span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ol>
          <p className="toc-more">
            <a className="link" href="#archive">另有 {archiveProjects.length} 个项目收在项目索引 <Arrow /></a>
          </p>
        </div>
        <figure className="toc-preview" aria-hidden="true">
          <div className="stage"><Plate shot={projectShots[project.id][0]} /></div>
          <figcaption className="label"><span>图版预览</span><span>{two(active + 1)} · {project.name}</span></figcaption>
        </figure>
      </div>
    </section>
  );
}

function Gallery({ project, number }) {
  const shots = projectShots[project.id];
  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef(null);
  const strip = useRef(null);
  const hover = useRef(0);
  const shot = shots[selected];
  const figure = `图 ${number}-${selected + 1}`;

  useEffect(() => () => clearTimeout(hover.current), []);

  function step(event, focus) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const next = (selected + shots.length + (event.key === 'ArrowRight' ? 1 : -1)) % shots.length;
    setSelected(next);
    if (focus) strip.current.children[next].focus();
  }

  return (
    <figure className="gallery">
      <div className="stage">
        <Plate as="button" type="button" shot={shot} aria-haspopup="dialog" aria-label={`放大查看：${shot.title}`}
          onClick={() => {
            setZoomed(true);
            dialog.current.showModal();
          }} />
      </div>
      <figcaption className="caption" aria-live="polite">
        <span className="caption-no">{figure}</span>
        <strong>{shot.title}</strong>
        <span>{shot.explanation}</span>
      </figcaption>
      <div ref={strip} className="thumbs" role="group" aria-label={`${project.name}的画面`}
        onKeyDown={event => step(event, true)}>
        {shots.map((item, index) => (
          <button key={item.src} className="thumb" type="button" aria-pressed={selected === index}
            aria-label={`${index + 1}. ${item.title}`} style={{ '--ar': item.width / item.height }}
            onClick={() => setSelected(index)}
            onPointerEnter={event => {
              if (event.pointerType !== 'mouse') return;
              clearTimeout(hover.current);
              hover.current = setTimeout(() => setSelected(index), 90);
            }}
            onPointerLeave={() => clearTimeout(hover.current)}>
            <img src={item.preview} alt="" style={{ objectPosition: item.focus }} />
          </button>
        ))}
        <span className="thumbs-count en" aria-hidden="true">{two(selected + 1)} / {two(shots.length)}</span>
      </div>
      <dialog ref={dialog} className="lightbox" aria-label={`${project.name}：${shot.title}`}
        onKeyDown={step} onClose={() => setZoomed(false)}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}>
        {zoomed && <>
          <img key={shot.src} src={shot.src} alt={shot.alt} />
          <p className="lightbox-caption">
            <span className="caption-no">{figure}</span>
            <strong>{shot.title}</strong>
            <span>{shot.explanation}</span>
          </p>
          <form method="dialog"><button className="lightbox-close" aria-label="关闭放大图">×</button></form>
        </>}
      </dialog>
    </figure>
  );
}

export function Chapter({ project, index, total }) {
  const first = projectShots[project.id][0];
  const number = two(index + 1);

  return (
    <article id={project.id} className="chapter sheet" aria-labelledby={`${project.id}-title`}
      data-side={index % 2 ? 'verso' : 'recto'} data-format={first.width < first.height ? 'tall' : 'wide'}>
      <p className="chapter-slug label">
        <span>作品 {number} / {two(total)}</span>
        <span>{project.category}</span>
      </p>
      <header className="chapter-head">
        <span className="chapter-no en" aria-hidden="true">{number}</span>
        <h2 id={`${project.id}-title`} data-reveal="register">{project.name}</h2>
        <p className="chapter-headline" data-reveal style={{ '--d': '.15s' }}>{project.headline}</p>
      </header>
      <div className="chapter-body">
        <div className="chapter-text">
          <section>
            <h3 className="label">问题</h3>
            <p>{project.problem}</p>
          </section>
          <section className="note" data-reveal>
            <h3 className="note-tag hand">{notes.decision.hand}<Ring /></h3>
            <HandArrow shape="hook" />
            <p className="note-text hand">{project.decision}</p>
          </section>
          <section>
            <h3 className="label">交付</h3>
            <p>{project.result}</p>
          </section>
          <div className="chapter-meta">
            <p className="label">{project.stack.join(' / ')}</p>
            {project.repo && (
              <a className="link" href={project.repo} target="_blank" rel="noreferrer">
                项目源码 <Arrow dir="up-right" />
              </a>
            )}
          </div>
        </div>
        <Gallery project={project} number={index + 1} />
      </div>
      <div className="flow">
        <p className="label">流程</p>
        <ol>
          {project.flow.map((stage, order) => (
            <li key={stage} data-reveal style={{ '--d': `${order * 90}ms` }}>
              <span className="en" aria-hidden="true">{order + 1}</span>
              {stage}
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}

export default function Works() {
  return (
    <>
      <Contents />
      {featuredProjects.map((project, index) => (
        <Chapter key={project.id} project={project} index={index} total={featuredProjects.length} />
      ))}
    </>
  );
}
