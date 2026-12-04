import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio.js';

/**
 * Short, honest preloader: counts to 100 over ~1.2s, waits for window load,
 * then wipes upward. Never blocks longer than ~4s (your old one held 7s+).
 */
export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const DURATION = reduce ? 200 : 1200;
    let pageLoaded = document.readyState === 'complete';
    const onLoad = () => { pageLoaded = true; };
    window.addEventListener('load', onLoad);
    const failsafe = setTimeout(() => { pageLoaded = true; }, 4000);

    document.body.style.overflow = 'hidden';
    const start = performance.now();
    let raf = 0;
    let exitTimer = 0;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / DURATION);
      const progress = pageLoaded ? t : Math.min(t, 0.9);
      setCount(Math.round(progress * 100));
      if (progress >= 1) {
        setLeaving(true);
        exitTimer = setTimeout(onDone, reduce ? 0 : 800);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(failsafe);
      clearTimeout(exitTimer);
      window.removeEventListener('load', onLoad);
      document.body.style.overflow = '';
    };
  }, [onDone]);

  return (
    <div className={`preloader ${leaving ? 'is-leaving' : ''}`} role="status" aria-label="Loading portfolio">
      <div className="preloader__center">
        <span className="preloader__mark serif">{profile.initials.toLowerCase()}</span>
        <span className="preloader__caption">Designing the first impression…</span>
      </div>
      <div className="preloader__bottom">
        <span className="preloader__name">{profile.name}</span>
        <span className="preloader__count">{String(count).padStart(3, '0')}</span>
      </div>
      <div className="preloader__bar" style={{ transform: `scaleX(${count / 100})` }} />
    </div>
  );
}
