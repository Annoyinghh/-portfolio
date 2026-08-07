import { motion } from 'framer-motion';
import { products } from '../data/site.js';

export default function HeroFilmStrip() {
  const scrollToChapter = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="filmstrip-sec">
      <div className="filmstrip-label">
        <span>Featured Products // 四格产品电影胶片</span>
      </div>

      <div className="filmstrip-grid">
        {products.map((item, idx) => (
          <motion.div
            key={item.id}
            className="filmstrip-frame"
            style={{ '--chapter-theme': item.themeColor }}
            onClick={() => scrollToChapter(item.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && scrollToChapter(item.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 * idx + 0.3 }}
          >
            <img src={item.media.src} alt={item.name} className="filmstrip-img" loading="lazy" />
            <div className="filmstrip-overlay">
              <span className="filmstrip-num">FRAME 0{idx + 1} / 04</span>
              <span className="filmstrip-title">{item.name} — {item.headline}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
