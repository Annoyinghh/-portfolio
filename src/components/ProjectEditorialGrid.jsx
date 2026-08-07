import { motion } from 'framer-motion';
import { featuredProjects, getImageUrl } from '../data/site.js';

export default function ProjectEditorialGrid({ onOpenImage }) {
  return (
    <section className="editorial-ivory-sec">
      <div className="wrap">
        <h2 className="ivory-sec-head">SELECTED SYSTEM INDEX</h2>

        <div className="editorial-2x2-grid">
          {featuredProjects.map((proj, idx) => (
            <motion.article
              key={proj.id}
              className="editorial-grid-item"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="editorial-item-num">
                #{idx + 1} {proj.domain}
              </div>

              <h3 className="editorial-item-title">{proj.englishTitle}</h3>

              {/* 电蓝双色网点海报，悬停恢复彩色 */}
              <div
                className="halftone-poster-wrap"
                onClick={() => onOpenImage(getImageUrl(proj.image), proj.name)}
                title="点击全屏放大预览"
              >
                <img
                  src={getImageUrl(proj.image)}
                  alt={proj.name}
                  className="halftone-poster-img"
                  loading="lazy"
                />
              </div>

              <p className="editorial-item-desc">{proj.shortDescription}</p>

              <a
                href={proj.repo}
                target="_blank"
                rel="noreferrer"
                className="editorial-item-link"
              >
                VIEW PROJECT ↗
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
