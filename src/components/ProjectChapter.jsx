import { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectDetails from './ProjectDetails.jsx';

export default function ProjectChapter({ product, index, onOpenImage }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <motion.article
      id={product.id}
      className="project-chapter"
      style={{ '--chapter-color': product.themeColor }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="chapter-header">
        <div className="chapter-badge-row">
          <span className="chapter-index">CHAPTER 0{index + 1}</span>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'var(--font-heading)' }}>
            // {product.name}
          </span>
        </div>
        <h2 className="chapter-title">{product.name}</h2>
        <p className="chapter-headline">{product.headline}</p>
      </div>

      {/* 占据 60%-70% 视觉面积的电影级舞台展框 */}
      {product.media && (
        <div
          className="chapter-media-stage"
          onClick={() => onOpenImage(product.media.src, `${product.name} 高清画面`)}
          title="点击放大预览"
          style={{ cursor: 'zoom-in' }}
        >
          <div className="stage-top-bar">
            <div className="stage-dots">
              <div className="stage-dot" />
              <div className="stage-dot" />
              <div className="stage-dot" />
            </div>
            <span>PRODUCT SCREENSHOT // 100% REAL SCREENSHOT</span>
          </div>

          <img
            src={product.media.src}
            alt={product.media.alt || product.name}
            className="chapter-media-img"
            loading="lazy"
          />
        </div>
      )}

      {/* 章节下半部分：三项能力 + 职责说明 + 动作按钮 */}
      <div className="chapter-content-grid">
        <div>
          <div className="section-subhead">Core Capabilities // 核心能力</div>
          <div className="capabilities-list">
            {product.capabilities.map((cap, i) => (
              <div key={i} className="capability-item">
                {cap}
              </div>
            ))}
          </div>

          <div className="action-bar">
            {product.repo && (
              <a
                href={product.repo}
                target="_blank"
                rel="noreferrer"
                className="btn-chapter-code"
              >
                ↗ 查看代码 (GitHub)
              </a>
            )}
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="btn-toggle-tech"
              aria-expanded={showDetails}
            >
              {showDetails ? '收起技术细节 ↑' : '查看技术细节 ↓'}
            </button>
          </div>

          {/* 折叠的技术细节 */}
          {showDetails && (
            <ProjectDetails details={product.technicalDetails} themeColor={product.themeColor} />
          )}
        </div>

        <div>
          <div className="role-box">
            <div className="role-title">My Role & Contribution // 个人职责</div>
            <p className="role-desc">{product.role}</p>
          </div>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: '1.7' }}>
            {product.summary}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
