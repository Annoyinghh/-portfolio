import { useEffect } from 'react';

export default function ImageModal({ src, alt, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!src) return null;

  return (
    <div
      className="image-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="查看高清截图"
    >
      <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="image-modal-close" onClick={onClose} aria-label="关闭">
          ✕
        </button>
        <img src={src} alt={alt || '高清截图'} className="image-modal-img" />
        <div className="image-modal-caption">{alt}</div>
      </div>
    </div>
  );
}
