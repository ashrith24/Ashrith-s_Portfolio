import { useCallback, useRef, useState } from 'react';
import StarField from './StarField.jsx';
import { ArrowUpRight, ArrowRight, Sparkle } from './Icons.jsx';
import { useTypewriter } from '../hooks/useTypewriter.js';
import { profile, marquee } from '../data/portfolio.js';
import Lightbox from './Lightbox.jsx';

export default function Hero({ ready }) {
  const ref = useRef(null);
  const [viewerOpen, setViewerOpen] = useState(false);
  const closeViewer = useCallback(() => setViewerOpen(false), []);
  const typed = useTypewriter(profile.roles, { enabled: ready });

  // Spotlight that follows the pointer (keeps your radial-glow look, but alive)
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--sx', `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty('--sy', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <section id="top" ref={ref} className={`hero ${ready ? 'is-ready' : ''}`} onMouseMove={onMove}>
      <StarField />
      <div className="hero__spotlight" aria-hidden="true" />

      <div className="hero__inner container">
        <div className="hero__text">
          <p className="hero__badge anim" style={{ '--d': '0ms' }}>
            <span className="pulse-dot" /> {profile.availability}
          </p>

          <h1 className="hero__title">
            <span className="hero__line"><span className="anim" style={{ '--d': '80ms' }}>Hello, I&apos;m</span></span>
            <span className="hero__line"><span className="serif anim hero__name" style={{ '--d': '160ms' }}>{profile.firstName}</span></span>
            <span className="hero__line"><span className="serif anim hero__name" style={{ '--d': '240ms' }}>{profile.lastName}.</span></span>
          </h1>

          <p className="hero__role anim" style={{ '--d': '340ms' }}>
            <span className="hero__role-label">I&apos;m a</span>{' '}
            <span className="hero__typed">{typed}</span>
            <span className="hero__caret" aria-hidden="true" />
            <span className="sr-only">{profile.roles.join(', ')}</span>
          </p>

          <p className="hero__desc anim" style={{ '--d': '420ms' }}>{profile.intro}</p>

          <div className="hero__ctas anim" style={{ '--d': '500ms' }}>
            <a href="#work" className="btn btn--primary">
              View my work <ArrowRight />
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn--ghost">
              Résumé <ArrowUpRight />
            </a>
          </div>
        </div>

        <div className="hero__visual anim" style={{ '--d': '300ms' }}>
          <div className="portrait">
            <div className="portrait__ring portrait__ring--a" />
            <div className="portrait__ring portrait__ring--b" />
            <button className="portrait__open" onClick={() => setViewerOpen(true)} aria-label="Open portrait">
              <img src={profile.heroPhoto} alt={`Portrait of ${profile.name}`} className="portrait__img" />
            </button>
            <span className="chip chip--tl"><Sparkle size={10} /> Design</span>
            <span className="chip chip--br">{'</>'} Code</span>
          </div>
        </div>
      </div>

      <div className="hero__bottom">
        <div className="marquee" aria-label="Tools I use">
          <div className="marquee__track">
            {[...marquee, ...marquee].map((item, i) => (
              <span key={i} className="marquee__item" aria-hidden={i >= marquee.length}>
                {item} <Sparkle size={9} />
              </span>
            ))}
          </div>
        </div>
        <a href="#about" className="scroll-cue" aria-label="Scroll to About">
          <span>Scroll</span>
          <i />
        </a>
      </div>
      {viewerOpen && <Lightbox images={[{ src: profile.heroPhoto, alt: `Portrait of ${profile.name}` }]} index={0} onClose={closeViewer} onNavigate={() => {}} />}
    </section>
  );
}
