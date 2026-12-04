import { useEffect, useRef, useState } from 'react';
import SectionHeader from './SectionHeader.jsx';
import Reveal from './Reveal.jsx';
import { education } from '../data/portfolio.js';

/**
 * Replaces the absolutely-positioned cards + 170 lines of scroll math in
 * script.js. The rail fills with scroll progress via one CSS variable, and
 * the card nearest the viewport centre glows (same idea as your gold-active).
 */
export default function Education() {
  const listRef = useRef(null);
  const itemRefs = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = list.getBoundingClientRect();
      const rail = list.querySelector('.timeline__rail');
      const dots = itemRefs.current.map((item) => item?.querySelector('.timeline__dot')).filter(Boolean);
      if (rail && dots.length) {
        const first = dots[0].getBoundingClientRect();
        const last = dots[dots.length - 1].getBoundingClientRect();
        rail.style.top = `${first.top + first.height / 2 - rect.top}px`;
        rail.style.bottom = `${rect.bottom - (last.top + last.height / 2)}px`;
      }
      const mid = window.innerHeight * 0.55;
      const progress = Math.min(1, Math.max(0, (mid - rect.top) / rect.height));
      list.style.setProperty('--progress', progress.toFixed(4));

      let best = 0;
      let bestDist = Infinity;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <section id="education" className="section panel">
      <div className="container">
        <SectionHeader index="02" eyebrow="Education" title="Where I" accent="learned" after=" the craft." />

        <div className="timeline" ref={listRef}>
          <div className="timeline__rail" aria-hidden="true">
            <div className="timeline__fill" />
          </div>
          <ol className="timeline__list">
          {education.map((item, i) => (
            <li
              key={item.title}
              ref={(el) => { itemRefs.current[i] = el; }}
              className={`timeline__item ${i % 2 ? 'is-left' : 'is-right'} ${active === i ? 'is-active' : ''}`}
            >
              <span className="timeline__dot" aria-hidden="true" />
              <span className="timeline__year">{item.years}</span>
              <Reveal className="edu-card">
                <div className="edu-card__head">
                  <div>
                    {item.status && <span className="edu-card__status">{item.status}</span>}
                    <h3 className="edu-card__title">{item.title}</h3>
                    <p className="edu-card__school">{item.school}</p>
                  </div>
                  <div className="edu-card__score">
                    <span>{item.score}</span>
                    <small>{item.scoreLabel}</small>
                  </div>
                </div>
                <p className="edu-card__meta">{item.meta}</p>
              </Reveal>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
