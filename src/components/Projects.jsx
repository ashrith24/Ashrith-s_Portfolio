import { useMemo, useState } from 'react';
import SectionHeader from './SectionHeader.jsx';
import Reveal from './Reveal.jsx';
import { ArrowUpRight } from './Icons.jsx';
import { projects } from '../data/portfolio.js';

const FILTERS = ['All', 'Development', 'Design', 'Machine Learning'];
const PROJECT_ORDER = ['binary-breaker', 'bitflex', 'hopease', 'movie-search', 'coffee', 'breast-cancer'];

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return '';
  }
};

/** Browser-frame preview. Shows `cover` if set, otherwise a typographic placeholder. */
function Preview({ project }) {
  return (
    <div className="preview">
      <div className="preview__bar">
        <span className="preview__dots"><i /><i /><i /></span>
        <span className="preview__url mono">{hostOf(project.link)}</span>
      </div>
      <div className="preview__body">
        {project.cover ? (
          <img src={project.cover} alt={`${project.title} preview`} loading="lazy" />
        ) : (
          <div className="preview__placeholder">
            <span className="preview__cat mono">{project.category}</span>
            <span className="preview__word serif">{project.title}</span>
            <span className="preview__hint mono">Add a screenshot → data/portfolio.js · cover</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [activeId, setActiveId] = useState(PROJECT_ORDER[0]);

  const list = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter))
      .sort((a, b) => PROJECT_ORDER.indexOf(a.id) - PROJECT_ORDER.indexOf(b.id)),
    [filter]
  );
  const active = list.find((p) => p.id === activeId) ?? list[0];
  const activeIndex = list.indexOf(active);

  return (
    <section id="work" className="section panel">
      <div className="container">
        <SectionHeader
          index="04"
          eyebrow="Selected work"
          title="Things I've"
          accent="designed"
          after=" & built."
          aside={
            <div className="filters" role="tablist" aria-label="Filter projects">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  role="tab"
                  aria-selected={filter === f}
                  className={`filter ${filter === f ? 'is-active' : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          }
        />

        <div className="work">
          <Reveal as="ul" className="work__list">
            {list.map((p, i) => (
              <li key={p.id}>
                <button
                  className={`work__item ${p.id === active.id ? 'is-active' : ''}`}
                  onClick={() => setActiveId(p.id)}
                  aria-pressed={p.id === active.id}
                >
                  <span className="work__index mono">{String(i + 1).padStart(2, '0')}</span>
                  <span className="work__meta">
                    <span className="work__title">{p.title}</span>
                    <span className="work__summary">{p.summary}</span>
                  </span>
                  <span className="work__cat mono">{p.category}</span>
                </button>
              </li>
            ))}
          </Reveal>

          <Reveal delay={120} className="work__detail">
            <article key={active.id} className="case">
              <Preview project={active} />
              <div className="case__head">
                <div>
                  <p className="eyebrow">{active.context}</p>
                  <h3 className="case__title">{active.title}</h3>
                </div>
                <span className="case__counter mono">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
                </span>
              </div>
              <p className="case__desc">{active.description}</p>
              <div className="case__cols">
                <div>
                  <p className="eyebrow">Highlights</p>
                  <ul className="case__highlights">
                    {active.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow">Stack</p>
                  <ul className="tag-list">
                    {active.tech.map((t) => <li key={t} className="tag">{t}</li>)}
                  </ul>
                </div>
              </div>
              {active.link && (
                <a href={active.link} target="_blank" rel="noreferrer" className="btn btn--primary">
                  {active.linkLabel || 'View project'} <ArrowUpRight />
                </a>
              )}
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
