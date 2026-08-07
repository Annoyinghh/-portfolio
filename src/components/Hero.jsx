import { motion } from 'framer-motion';
import { profile } from '../data/site.js';
import HeroFilmStrip from './HeroFilmStrip.jsx';

export default function Hero() {
  return (
    <section id="top" className="hero-stage">
      <div className="wrap">
        <div className="hero-content">
          <motion.div
            className="hero-tagline-badge"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span>Product Showcase 2026/2027</span>
          </motion.div>

          <motion.h1
            className="hero-main-h1"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {profile.heroTitle}
            <br />
            {profile.heroTitleHighlight}
          </motion.h1>

          <motion.p
            className="hero-sub-p"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {profile.heroSubtitle}
          </motion.p>

          <motion.div
            className="hero-action-group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <a href="#works" className="btn-hero-primary">
              观看作品
            </a>
            {profile.contact.resumeUrl && (
              <a href={profile.contact.resumeUrl} target="_blank" rel="noreferrer" className="btn-hero-secondary">
                下载 PDF 简历
              </a>
            )}
          </motion.div>
        </div>

        {/* 标志性四格电影胶片 */}
        <HeroFilmStrip />
      </div>
    </section>
  );
}
