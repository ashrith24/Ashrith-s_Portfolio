import { useCallback, useState } from 'react';
import SectionHeader from './SectionHeader.jsx';
import Reveal from './Reveal.jsx';
import Lightbox from './Lightbox.jsx';
import { leadership } from '../data/portfolio.js';

export default function Leadership() {
  const [viewer, setViewer] = useState(null); // { images, index }

  const close = useCallback(() => setViewer(null), []);
  const navigate = useCallback((dir) => {
    setViewer((v) => v && { ...v, index: (v.index + dir + v.images.length) % v.images.length });
  }, []);

  return (
    <section id="leadership" className="section panel">
      <div className="container">
        <SectionHeader index="05" eyebrow="Leadership" title="Beyond the" accent="screen." />

        <ol className="roles">
          {leadership.map((item, i) => (
            <Reveal as="li" key={item.org} className="role">
              <div className="role__side">
                <span className="role__index serif">{String(i + 1).padStart(2, '0')}</span>
                <span className="mono dim">{item.period}</span>
              </div>
              <div className="role__body">
                <h3 className="role__title">{item.role}</h3>
                <p className="role__org">{item.org}</p>
                <p className="role__desc">{item.description}</p>
                <ul className="tag-list">
                  {item.tags.map((t) => <li key={t} className="tag">{t}</li>)}
                </ul>
                <ul className="gallery" aria-label={`${item.org} photos`}>
                  {item.images.map((img, j) => (
                    <li key={img.src}>
                      <button
                        className="gallery__thumb"
                        onClick={() => setViewer({ images: item.images, index: j })}
                        aria-label={`Open photo: ${img.alt}`}
                      >
                        <img src={img.src} alt="" loading="lazy" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      {viewer && <Lightbox images={viewer.images} index={viewer.index} onClose={close} onNavigate={navigate} />}
    </section>
  );
}
