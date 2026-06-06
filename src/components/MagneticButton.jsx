import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Wraps any child element with a magnetic pull effect.
 * The button drifts toward the cursor and springs back on leave.
 * strength: how far (0–1) the button travels relative to cursor distance.
 */
export default function MagneticButton({ children, strength = 0.38 }) {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Outer wrapper — slow spring, feels "heavy"
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.6 });

  // Inner text — slightly faster + smaller range = parallax depth
  const innerX = useTransform(springX, (v) => v * 0.35);
  const innerY = useTransform(springY, (v) => v * 0.35);

  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  };

  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY, display: 'inline-flex' }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <motion.div style={{ x: innerX, y: innerY, display: 'inline-flex' }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
