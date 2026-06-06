import { useEffect, useRef } from 'react';

/**
 * Apple-style ambient cursor spotlight.
 * A large, soft radial glow that follows the mouse across the entire page.
 * Runs on requestAnimationFrame — zero layout thrash.
 */
export default function CursorSpotlight() {
  const ref = useRef(null);
  const raf = useRef(null);
  const pos = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (raf.current) return;
      raf.current = requestAnimationFrame(() => {
        const { x, y } = pos.current;
        if (el) {
          el.style.background = `radial-gradient(700px circle at ${x}px ${y}px, rgba(57,255,20,0.055), transparent 40%)`;
        }
        raf.current = null;
      });
    };

    const onLeave = () => {
      if (el) el.style.background = 'none';
    };

    window.addEventListener('mousemove', onMove);
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return <div ref={ref} className="cursor-spotlight" aria-hidden="true" />;
}
