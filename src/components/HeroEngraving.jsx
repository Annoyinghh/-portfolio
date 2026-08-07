import { motion } from 'framer-motion';
import { profile } from '../data/site.js';

export default function HeroEngraving() {
  return (
    <section id="top" className="editorial-hero-sec">
      <div className="wrap">
        <div className="hero-sub-banner">
          FULL-STACK · AI INFRASTRUCTURE · VISION · AUTOMATION
        </div>

        <div className="hero-layout-grid">
          <div>
            <motion.h1
              className="hero-main-h1"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {profile.heroTitle}
              <br />
              {profile.heroTitleLine2}
            </motion.h1>

            <motion.p
              className="hero-sub-desc"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              {profile.heroSubtitle}
            </motion.p>

            <motion.div
              className="hero-btn-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <a href="#works" className="btn-rect-primary">
                VIEW SELECTED WORK
              </a>
              {profile.contact.resumeUrl && (
                <a
                  href={profile.contact.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-rect-outline"
                >
                  DOWNLOAD RÉSUMÉ
                </a>
              )}
            </motion.div>
          </div>

          <motion.div
            className="hero-engraving-wrap"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src="/images/hero-system-engraving.png"
              alt="Allegorical Software Engineer Illustration"
              className="hero-engraving-img"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
