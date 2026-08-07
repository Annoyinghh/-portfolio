import { archiveProjects } from '../data/site.js';

export default function WorkIndex() {
  return (
    <section id="archive" className="editorial-index-sec">
      <div className="wrap">
        <div style={{ marginBottom: '40px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--c-blue)', letterSpacing: '0.12em' }}>
            ARCHIVE REPOSITORIES // 开源工程索引
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif-en)', fontSize: '36px', marginTop: '8px' }}>
            ADDITIONAL PROJECTS
          </h2>
        </div>

        <div>
          {archiveProjects.map((item) => (
            <div key={item.name} className="index-row-editorial">
              <span className="index-row-name">{item.name}</span>
              <span className="index-row-cat">{item.category}</span>
              <a
                href={item.repo}
                target="_blank"
                rel="noreferrer"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--c-blue)', fontWeight: '700', textAlign: 'right' }}
              >
                VIEW CODE ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
