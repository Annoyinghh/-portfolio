import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { featuredProjects, getImageUrl } from '../data/site.js';

export default function ProductStage({ onOpenImage }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const activeProj = featuredProjects[activeIdx];

  return (
    <section id="works" className="product-stage-sec">
      <div className="wrap">
        <div style={{ marginBottom: '32px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--c-blue)', letterSpacing: '0.12em' }}>
            SELECTED SYSTEMS // REAL PRODUCT DEMO
          </div>
        </div>

        {/* 顶部 4 大领域切换 Tabs */}
        <div className="stage-tab-bar">
          {featuredProjects.map((proj, idx) => (
            <button
              key={proj.id}
              onClick={() => {
                setActiveIdx(idx);
                setShowDetails(false);
              }}
              className={`stage-tab-btn ${activeIdx === idx ? 'active' : ''}`}
            >
              {proj.domain} — {proj.name}
            </button>
          ))}
        </div>

        {/* 真正产品演示展框 */}
        <div className="stage-screen-box">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeProj.id}
              src={getImageUrl(activeProj.image)}
              alt={activeProj.name}
              className="stage-screen-img"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              onClick={() => onOpenImage(getImageUrl(activeProj.image), activeProj.name)}
              title="点击全屏查看"
            />
          </AnimatePresence>
        </div>

        {/* 展框下方描述与能力列表 */}
        <div className="stage-meta-grid">
          <div>
            <h2 className="stage-head-h2">{activeProj.name}</h2>
            <div className="stage-head-sub">{activeProj.headline}</div>
            <p style={{ color: 'var(--c-gray)', fontSize: '15px', lineHeight: '1.65', marginBottom: '24px' }}>
              {activeProj.shortDescription}
            </p>

            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              {activeProj.repo && (
                <a
                  href={activeProj.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-rect-outline"
                  style={{ padding: '12px 24px' }}
                >
                  VIEW ON GITHUB ↗
                </a>
              )}
              <button
                onClick={() => setShowDetails(!showDetails)}
                style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--c-gray)', textDecoration: 'underline' }}
              >
                {showDetails ? 'COLLAPSE TECH DETAILS ↑' : 'VIEW TECH DETAILS ↓'}
              </button>
            </div>

            {/* 可折叠的技术细节 */}
            {showDetails && (
              <motion.div
                className="tech-details-box"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ color: 'var(--c-blue)', marginBottom: '12px', fontWeight: '700' }}>
                  ARCHITECTURE: {activeProj.technicalDetails.architecture}
                </div>
                {activeProj.technicalDetails.engineeringDecisions.map((dec, i) => (
                  <div key={i} style={{ marginBottom: '8px' }}>
                    0{i + 1}. {dec}
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--c-gray)', marginBottom: '16px' }}>
              VERIFIED CAPABILITIES // 核心能力
            </div>
            {activeProj.capabilities.map((cap, i) => (
              <div key={i} className="stage-cap-item">
                {cap}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
