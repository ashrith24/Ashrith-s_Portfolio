import { useEffect, useRef } from 'react';

/**
 * Rewritten version of stars.js: stars drift upward slowly and shift with
 * gentle parallax on mouse move (instead of all rushing to the cursor).
 * Retina-sharp, pauses when off-screen, static under reduced motion.
 */
export default function StarField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    let stars = [];
    let raf = 0;
    let visible = true;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const makeStar = () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: Math.random() * 0.8 + 0.2, // depth: nearer stars are bigger, faster, move more
      r: Math.random() * 1.2 + 0.25,
      a: Math.random() * 0.55 + 0.2,
      phase: Math.random() * Math.PI * 2,
      vy: Math.random() * 0.12 + 0.03,
    });

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(170, (w * h) / 8000));
      stars = Array.from({ length: count }, makeStar);
    };

    const draw = (t = 0) => {
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      for (const s of stars) {
        if (!reduce) {
          s.y -= s.vy * s.z;
          if (s.y < -4) {
            s.y = h + 4;
            s.x = Math.random() * w;
          }
        }
        const px = s.x + mouse.x * s.z * 24;
        const py = s.y + mouse.y * s.z * 24;
        const alpha = s.a * (0.6 + 0.4 * Math.sin(t * 0.0015 + s.phase));
        ctx.beginPath();
        ctx.arc(px, py, s.r * s.z + 0.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
        ctx.fill();
      }
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      mouse.tx = -(e.clientX / window.innerWidth - 0.5);
      mouse.ty = -(e.clientY / window.innerHeight - 0.5);
    };

    resize();
    draw();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw();
    });
    ro.observe(parent);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}
