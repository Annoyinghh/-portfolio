import { archiveProjects, cover, featuredProjects, notes, pageNumber, profile, seeking, skillGroups } from '../data/site.js';
import { Arrow, Seal } from './Marks.jsx';
import './closing.css';

const two = number => String(number).padStart(2, '0');
const [buildYear, buildMonth] = __BUILD__.split('-');

export function Stack() {
  return (
    <section id="stack" className="section sheet stack" aria-labelledby="stack-title">
      <header className="section-head">
        <p className="label"><span>STACK</span><span>P. {pageNumber('stack')}</span></p>
        <h2 id="stack-title" data-reveal="register">技术栈<span className="en" lang="en">Stack</span></h2>
        <p>按做过的事分成四类，每类都能在本页找到对应的经历或项目。</p>
      </header>
      <div className="stack-grid">
        {skillGroups.map(({ title, tools, description, project }, index) => (
          <article key={title} data-reveal style={{ '--d': `${index * 110}ms` }}>
            <p className="stack-no en" aria-hidden="true">{two(index + 1)}</p>
            <h3>{title}</h3>
            <ul className="stack-tools">
              {tools.split(' / ').map(tool => <li key={tool}>{tool}</li>)}
            </ul>
            <p>{description}</p>
            <a className="link" href={`#${project.id}`}>见《{project.name}》 <Arrow /></a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Archive() {
  return (
    <section id="archive" className="section sheet" aria-labelledby="archive-title">
      <header className="section-head">
        <p className="label"><span>INDEX</span><span>P. {pageNumber('archive')}</span></p>
        <h2 id="archive-title" data-reveal="register">项目索引<span className="en" lang="en">Index</span></h2>
        <p>从计算机视觉和后端服务，到浏览器与桌面工具。</p>
      </header>
      <ol className="index">
        {archiveProjects.map(({ name, category, repo }, index) => {
          const row = <>
            <span className="index-no en">{two(featuredProjects.length + index + 1)}</span>
            <span className="index-name">{name}</span>
            <span className="index-leader" aria-hidden="true" />
            <span className="index-category label">{category}</span>
            {repo && <Arrow dir="up-right" />}
          </>;
          return (
            <li key={name} data-reveal style={{ '--d': `${index * 50}ms` }}>
              {repo ? <a href={repo} target="_blank" rel="noreferrer">{row}</a> : <div>{row}</div>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function Colophon() {
  return (
    <section id="about" className="section sheet colophon" aria-labelledby="about-title">
      <header className="section-head">
        <p className="label"><span>ABOUT / COLOPHON</span><span>P. {pageNumber('about')}</span></p>
        <h2 id="about-title" data-reveal="register">你好，<br />我是{profile.name}。</h2>
        <p>{cover.about}</p>
      </header>
      <div className="colophon-grid">
        <div className="colophon-contact">
          <p className="label">来信聊{seeking.role}</p>
          {profile.emails.map(email => (
            <a key={email} className="colophon-mail" href={`mailto:${email}`}>
              <span className="link">{email}</span> <Arrow dir="up-right" />
            </a>
          ))}
          <div className="signoff" data-reveal>
            <Seal name={profile.name} />
            <p className="hand">{notes.signoff.hand}</p>
          </div>
        </div>
        <dl className="colophon-table">
          <div><dt>作者</dt><dd>{profile.name} <span className="en" lang="en">{profile.englishName}</span></dd></div>
          <div><dt>求职</dt><dd>{seeking.role} · {seeking.field}</dd></div>
          <div><dt>地点</dt><dd>{seeking.cities}，{seeking.citiesNote}</dd></div>
          <div><dt>院校</dt><dd>{profile.school} · {profile.major}</dd></div>
          <div>
            <dt>代码</dt>
            <dd><a className="link" href={profile.github} target="_blank" rel="noreferrer">github.com/{profile.handle}</a></dd>
          </div>
          <div>
            <dt>简历</dt>
            <dd><a className="link" href={profile.resumeUrl} target="_blank" rel="noreferrer">PDF 下载</a></dd>
          </div>
          <div><dt>字体</dt><dd>思源宋体 · 霞鹜文楷 · Bodoni Moda · IBM Plex Mono</dd></div>
          <div><dt>版次</dt><dd>{buildYear} 年 {Number(buildMonth)} 月</dd></div>
        </dl>
      </div>
      <footer className="base label">
        <span>© {buildYear} {profile.englishName}</span>
        <a href="#top"><Arrow dir="left" /> 回到封面</a>
      </footer>
    </section>
  );
}
