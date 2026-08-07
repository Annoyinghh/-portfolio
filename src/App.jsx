import { useState } from 'react';
import { products } from './data/site.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import ProjectChapter from './components/ProjectChapter.jsx';
import WorkIndex from './components/WorkIndex.jsx';
import AboutContact from './components/AboutContact.jsx';
import ImageModal from './components/ImageModal.jsx';

export default function App() {
  const [activeModalImg, setActiveModalImg] = useState(null);

  const handleOpenImage = (src, alt) => {
    setActiveModalImg({ src, alt });
  };

  return (
    <>
      <Nav />
      <main>
        <Hero />

        {/* 四款核心产品发布章节 */}
        <section id="works" className="wrap" style={{ paddingTop: '40px' }}>
          {products.map((item, idx) => (
            <ProjectChapter
              key={item.id}
              product={item}
              index={idx}
              onOpenImage={handleOpenImage}
            />
          ))}
        </section>

        {/* 其他项目一行式索引 */}
        <WorkIndex />

        {/* 能力概览与关于 / 联系 / 简历 */}
        <AboutContact />
      </main>

      {/* 全屏放大 Modal Lightbox */}
      {activeModalImg && (
        <ImageModal
          src={activeModalImg.src}
          alt={activeModalImg.alt}
          onClose={() => setActiveModalImg(null)}
        />
      )}
    </>
  );
}
