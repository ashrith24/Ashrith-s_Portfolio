import Reveal from './Reveal.jsx';

/** "(02) — Education" eyebrow + a title with an italic serif accent word. */
export default function SectionHeader({ index, eyebrow, title, accent, after = '', aside }) {
  return (
    <header className="section-header">
      <Reveal>
        <p className="eyebrow">
          <span className="eyebrow__index">({index})</span> {eyebrow}
        </p>
        <h2 className="section-title">
          {title} {accent && <em className="serif">{accent}</em>}
          {after}
        </h2>
      </Reveal>
      {aside && (
        <Reveal delay={120} className="section-header__aside">
          {aside}
        </Reveal>
      )}
    </header>
  );
}
