import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Close } from './Icons.jsx';

/** Accessible gallery viewer: Esc closes, ←/→ navigate, focus moves to close button. */
export default function Lightbox({ images, index, onClose, onNavigate }) {
  const closeRef = useRef(null);
  const touchStartX = useRef(null);
  const img = images[index];

  useEffect(() => {
    const prevFocus = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prevFocus?.focus?.();
    };
  }, [onClose, onNavigate]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={img.alt} onClick={onClose}>
      <figure
        className="lightbox__figure"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => { touchStartX.current = e.changedTouches[0]?.clientX ?? null; }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null || images.length < 2) return;
          const delta = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(delta) > 48) onNavigate(delta < 0 ? 1 : -1);
          touchStartX.current = null;
        }}
      >
        <img src={img.src} alt={img.alt} />
        <figcaption>
          <span>{img.alt}</span>
          <span className="mono dim">{index + 1} / {images.length}</span>
        </figcaption>
      </figure>
      <button ref={closeRef} className="lightbox__btn lightbox__close" onClick={onClose} aria-label="Close">
        <Close />
      </button>
      {images.length > 1 && (
        <>
          <button className="lightbox__btn lightbox__prev" onClick={(e) => { e.stopPropagation(); onNavigate(-1); }} aria-label="Previous image">
            <ArrowLeft size={18} />
          </button>
          <button className="lightbox__btn lightbox__next" onClick={(e) => { e.stopPropagation(); onNavigate(1); }} aria-label="Next image">
            <ArrowRight size={18} />
          </button>
        </>
      )}
    </div>
  );
}
