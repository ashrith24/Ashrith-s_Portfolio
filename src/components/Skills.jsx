import { useRef } from 'react';
import SectionHeader from './SectionHeader.jsx';
import Reveal from './Reveal.jsx';
import { skills, process } from '../data/portfolio.js';

/**
 * Evolution of your moving "hover-highlight": every card's border and
 * surface catch a soft light that follows the cursor across the whole grid.
 */
export default function Skills() {
  const gridRef = useRef(null);

  const onMove = (e) => {
    const cards = gridRef.current?.querySelectorAll('.skill-card');
    cards?.forEach((card) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  };

  return (
    <section id="skills" className="section panel">
      <div className="container">
        <SectionHeader
          index="03"
          eyebrow="Expertise"
          title="Tools for"
          accent="both sides"
          after=" of the handoff."
          aside={<p className="muted">I design it, then I build it. Here is what I reach for at each stage.</p>}
        />

        <div className="skills-grid" ref={gridRef} onMouseMove={onMove}>
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={i * 60} className="skill-card">
              <div className="skill-card__inner">
                <div className="skill-card__top">
                  <span className="mono dim">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mono dim">{group.items.length} tools</span>
                </div>
                <h3 className="skill-card__title">{group.title}</h3>
                <p className="skill-card__note">{group.note}</p>
                <ul className="tag-list">
                  {group.items.map((s) => <li key={s} className="tag">{s}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="process">
          <p className="eyebrow">How I work</p>
          <ol className="process__steps">
            {process.map((p, i) => (
              <li key={p.step} className="process__step">
                <span className="mono dim">{String(i + 1).padStart(2, '0')}</span>
                <h4>{p.step}</h4>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
