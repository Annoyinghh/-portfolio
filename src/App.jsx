import { useState } from 'react';
import EditorialNav from './components/EditorialNav.jsx';
import HeroEngraving from './components/HeroEngraving.jsx';
import ProductStage from './components/ProductStage.jsx';
import ProjectEditorialGrid from './components/ProjectEditorialGrid.jsx';
import WorkIndex from './components/WorkIndex.jsx';
import ClosingStatement from './components/ClosingStatement.jsx';
import ImageModal from './components/ImageModal.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

export default function App() {
  const [activeModalImg, setActiveModalImg] = useState(null);

  const handleOpenImage = (src, alt) => {
    setActiveModalImg({ src, alt });
  };

  return (
    <>
      <EditorialNav />
      <main>
        {/* 首屏：标题 + 原创四手工程师雕版插画 */}
        <HeroEngraving />

        {/* 全宽黑色产品演示区 */}
        <ProductStage onOpenImage={handleOpenImage} />

        {/* 米白色杂志式 2x2 项目网格 */}
        <ProjectEditorialGrid onOpenImage={handleOpenImage} />

        {/* 开源工程索引 */}
        <WorkIndex />

        {/* 页尾电蓝巨型裁切文字与联系 */}
        <ClosingStatement />
      </main>

      {/* 右下角返回顶部悬浮按钮 */}
      <ScrollToTop />

      {/* 高清放大 Modal */}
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
