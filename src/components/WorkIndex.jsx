import { otherProjects } from '../data/site.js';

export default function WorkIndex() {
  return (
    <section id="archive" className="work-index-sec">
      <div className="wrap">
        <div style={{ marginBottom: '40px' }}>
          <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Work Index // 其他项目索引
          </span>
          <h2 style={{ fontSize: '32px', fontWeight: '800', marginTop: '8px' }}>
            更多工程探索与开源实践
          </h2>
        </div>

        <div className="index-list-wrap">
          {otherProjects.map((item) => (
            <div key={item.name} className="index-row-item">
              <span className="index-item-name">{item.name}</span>
              <span className="index-item-cat">{item.category}</span>
              <a
                href={item.repo}
                target="_blank"
                rel="noreferrer"
                className="index-item-link"
              >
                ↗ View Code
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
