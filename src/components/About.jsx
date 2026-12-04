import { useCallback, useState } from 'react';
import SectionHeader from './SectionHeader.jsx';
import Reveal from './Reveal.jsx';
import Lightbox from './Lightbox.jsx';
import { ArrowUpRight } from './Icons.jsx';
import { profile, about, stats, socials } from '../data/portfolio.js';

export default function About() {
  const [viewerOpen, setViewerOpen] = useState(false);
  const closeViewer = useCallback(() => setViewerOpen(false), []);

  return (
    <section id="about" className="section panel">
      <div className="container">
        <SectionHeader index="01" eyebrow="About" title="Designer by eye," accent="developer" after=" by hand." />

        <div className="bento">
          <Reveal className="bento__card bento__photo">
            <button className="bento__photo-open" onClick={() => setViewerOpen(true)} aria-label="Open portrait photo">
              <img src={profile.aboutPhoto} alt={profile.name} loading="lazy" />
            </button>
            <div className="bento__photo-caption">
              <span className="eyebrow">Based in</span>
              <strong>{profile.location}</strong>
            </div>
          </Reveal>

          <Reveal delay={80} className="bento__card bento__intro">
            <p className="bento__statement">
              {about.statement.before}
              <em className="serif">{about.statement.accent}</em>
              {about.statement.after}
            </p>
            <p className="muted">{about.description}</p>
          </Reveal>

          <Reveal delay={140} className="bento__card bento__stats">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <span className="stat__value">{s.value}</span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </Reveal>

          <Reveal delay={60} className="bento__card">
            <p className="eyebrow">Strengths</p>
            <ul className="tag-list">
              {about.strengths.map((s) => <li key={s} className="tag">{s}</li>)}
            </ul>
          </Reveal>

          <Reveal delay={120} className="bento__card">
            <p className="eyebrow">Off-screen</p>
            <ul className="tag-list">
              {about.hobbies.map((h) => <li key={h} className="tag">{h}</li>)}
            </ul>
          </Reveal>

          <Reveal delay={180} className="bento__card bento__now">
            <p className="eyebrow"><span className="pulse-dot" /> Currently</p>
            <p className="bento__now-text">{about.currently}</p>
            <ul className="link-list">
              {socials.slice(0, 3).map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="link-arrow">
                    {s.label} <ArrowUpRight size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
      {viewerOpen && <Lightbox images={[{ src: profile.aboutPhoto, alt: `Portrait of ${profile.name}` }]} index={0} onClose={closeViewer} onNavigate={() => {}} />}
    </section>
  );
}
