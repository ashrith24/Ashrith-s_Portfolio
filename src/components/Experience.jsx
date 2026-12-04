import { useEffect, useRef } from 'react';
import Reveal from './Reveal.jsx';

const experiences = [
  {
    number: '01',
    title: 'Junior Software Engineer',
    company: 'nDMatrix.ai',
    type: 'Full-time',
    duration: 'September 2026 – Present',
    location: 'Hyderabad, India',
    description: 'Working as a Junior Software Engineer with a focus on UI/UX design. Actively involved in designing production-level EdTech applications, creating intuitive, user-friendly interfaces and seamless digital experiences. Collaborating with development teams to bridge functionality and design, delivering impactful and scalable products.',
    current: true,
  },
  {
    number: '02',
    title: 'UI/UX Intern',
    company: 'nDMatrix Private Limited',
    type: 'Internship',
    duration: 'March 2026 – August 2026',
    location: 'Hyderabad, India',
    description: "Contributed to two internship projects while also gaining hands-on experience working on the company's live production platform. Involved in UI/UX design for the main platform and multiple modules of the company's HRMS portal, focusing on creating user-centric interfaces, improving usability and maintaining consistent design standards across applications.",
    current: false,
  },
];

export default function Experience() {
  const listRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const list = listRef.current;
    const positionRail = () => {
      if (!list || itemRefs.current.length < 2) return;
      const listRect = list.getBoundingClientRect();
      const first = itemRefs.current[0].getBoundingClientRect();
      const last = itemRefs.current[itemRefs.current.length - 1].getBoundingClientRect();
      list.style.setProperty('--rail-top', `${first.top + first.height / 2 - listRect.top}px`);
      list.style.setProperty('--rail-bottom', `${listRect.bottom - (last.top + last.height / 2)}px`);
    };
    positionRail();
    const observer = new ResizeObserver(positionRail);
    if (list) observer.observe(list);
    window.addEventListener('resize', positionRail);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', positionRail);
    };
  }, []);

  return (
    <section id="experience" className="section panel experience">
      <div className="container">
        <header className="section-header experience__header">
          <Reveal>
            <p className="eyebrow">Career path</p>
            <h2 className="section-title">Work <em className="serif">Experience</em></h2>
          </Reveal>
          <Reveal delay={120} className="section-header__aside">
            <p className="muted">A path from thoughtful interfaces to building the software behind them.</p>
          </Reveal>
        </header>

        <ol className="experience__list" ref={listRef}>
          {experiences.map((item, i) => (
            <li key={item.number} ref={(el) => { itemRefs.current[i] = el; }} className="experience__item">
              <span className="experience__marker" aria-hidden="true">
                <span>{item.number}</span>
              </span>
              <Reveal delay={i * 100} className="experience-card">
                <div className="experience-card__top">
                  <span className="eyebrow">{item.type}</span>
                  {item.current && <span className="experience-card__current"><i /> Current role</span>}
                </div>
                <div className="experience-card__body">
                  <div>
                    <h3 className="experience-card__title">{item.title}</h3>
                    <p className="experience-card__company">{item.company}</p>
                  </div>
                  <div className="experience-card__details">
                    <span className="experience-card__location">{item.location}</span>
                    <p className="experience-card__duration mono">{item.duration}</p>
                  </div>
                </div>
                <p className="experience-card__description">{item.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
