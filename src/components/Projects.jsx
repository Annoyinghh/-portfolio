import { useState } from 'react';
import { featuredProjects, archiveProjects } from '../data/site.js';
import ArchitectureDiagram from './ArchitectureDiagram.jsx';
import ImageModal from './ImageModal.jsx';

export default function Projects() {
  const [activeModalImg, setActiveModalImg] = useState(null);

  return (
    <>
      {/* 全屏放大 Lightbox Modal */}
      {activeModalImg && (
        <ImageModal
          src={activeModalImg.src}
          alt={activeModalImg.alt}
          onClose={() => setActiveModalImg(null)}
        />
      )}

      {/* 重点单页深度剖析 (Featured Single-Page Case Studies) */}
      <section id="cases" className="featured-sec">
        <div id="projects" style={{ position: 'relative', top: '-80px' }} />
        <div className="wrap">
          <div className="section-head">
            <div className="sec-eyebrow"># flagship_case_studies</div>
            <h2 className="sec-title">重点案例深度剖析</h2>
            <p className="sec-desc">
              三款核心系统，记录从工程痛点发现、架构方案选型到实际编码落地的关键逻辑。
            </p>
          </div>

          <div>
            {featuredProjects.map((p, idx) => (
              <article id={p.id} key={p.id} className="bento-case-card">
                {/* 左侧：挑战、角色、解决方案、关键能力 */}
                <div>
                  <div className="bento-case-header">
                    <div className="case-num">CASE_0{idx + 1} // {p.repo}</div>
                    <h3 className="bento-case-title">{p.name}</h3>
                    <p className="bento-case-tagline">{p.tagline}</p>
                  </div>

                  <div className="section-block-title">[01] 项目挑战 & 需求背景</div>
                  <p className="case-desc-p">{p.challenge}</p>

                  <div className="section-block-title">[02] 个人职责与工作</div>
                  <p className="case-desc-p">{p.role}</p>

                  <div className="section-block-title">[03] 解决方案</div>
                  <p className="case-desc-p">{p.solution}</p>

                  <div className="section-block-title">[04] 关键能力与特性</div>
                  <ul className="case-cap-ul">
                    {p.keyCapabilities.map((cap, i) => (
                      <li key={i}>{cap}</li>
                    ))}
                  </ul>

                  <div className="section-block-title">[05] 技术栈</div>
                  <div style={{ marginTop: '8px' }}>
                    {p.stack.map((s) => (
                      <span key={s} className="chip-tag">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                    <a href={p.url} target="_blank" rel="noreferrer" className="btn-secondary-hero" style={{ padding: '8px 16px', fontSize: '13px' }}>
                      ↗ GitHub 代码仓库
                    </a>
                  </div>
                </div>

                {/* 右侧：设备展示框与架构图 */}
                <div>
                  <div className="section-block-title">[06] 真实运行界面 (点击可放大预览)</div>
                  {p.image && (
                    <div className="device-frame-box">
                      <div className="device-frame-header">
                        <span>DISPLAY // {p.id.toUpperCase()}</span>
                        <span style={{ color: 'var(--cyan-primary)' }}>100% REAL APPS</span>
                      </div>
                      <img
                        src={p.image}
                        alt={`${p.name} 真实运行界面截图`}
                        className="device-screen-img"
                        loading="lazy"
                        onClick={() => setActiveModalImg({ src: p.image, alt: `${p.name} 真实界面截图` })}
                      />
                      <span className="zoom-hint">🔍 点击可全屏放大查看高清画面</span>
                    </div>
                  )}

                  <div className="section-block-title">[07] 系统架构图</div>
                  <ArchitectureDiagram architecture={p.architecture} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 全量项目档案库 (Compact Project Archive) */}
      <section id="archive" className="archive-sec">
        <div className="wrap">
          <div className="section-head">
            <div className="sec-eyebrow"># project_archive</div>
            <h2 className="sec-title">全量项目档案库</h2>
            <p className="sec-desc">
              按技术与应用场景划分的更多开源/个人探索项目。
            </p>
          </div>

          {archiveProjects.map((group) => (
            <div key={group.category} style={{ marginBottom: '40px' }}>
              <h3 className="archive-cat-h3">⚡ {group.category}</h3>
              <div className="archive-grid">
                {group.list.map((item) => (
                  <div key={item.repo} className="archive-card">
                    <div>
                      <div className="arc-name">
                        <span>{item.name}</span>
                        {item.private ? (
                          <span className="chip-tag" style={{ fontSize: '10px', color: 'var(--orange-accent)', borderColor: 'var(--orange-accent)' }}>Private</span>
                        ) : (
                          <a href={item.url} target="_blank" rel="noreferrer" style={{ fontSize: '12px' }}>
                            ↗ code
                          </a>
                        )}
                      </div>
                      <p className="arc-desc">{item.summary}</p>
                    </div>

                    <div>
                      <div style={{ marginBottom: '12px' }}>
                        {item.stack.map((s) => (
                          <span key={s} className="chip-tag">
                            {s}
                          </span>
                        ))}
                      </div>
                      {item.demo && (
                        <a href={item.demo} target="_blank" rel="noreferrer" style={{ fontSize: '12px', color: 'var(--cyan-primary)' }}>
                          ↗ 在线 Demo
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
