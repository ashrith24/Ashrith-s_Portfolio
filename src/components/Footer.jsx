import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio.js';

function useLocalTime(timeZone) {
  const fmt = () =>
    new Intl.DateTimeFormat('en-IN', { timeZone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);
  return time;
}

export default function Footer() {
  const time = useLocalTime(profile.timezone);
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__row">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="mono dim">Local time · {time} IST</span>
          <a href="#top" className="link-arrow">Back to top ↑</a>
        </div>
        <p className="footer__wordmark" aria-hidden="true">
          <span className="serif">{profile.firstName} {profile.lastName}</span>
        </p>
      </div>
    </footer>
  );
}
