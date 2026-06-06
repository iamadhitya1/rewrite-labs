import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * Apple/Google keynote-style text reveal.
 * Wraps text in an overflow:hidden container, then slides it up
 * from below the clip edge when scrolled into view.
 *
 * Props:
 *   as        — tag to render (default: 'h2')
 *   className — passed to the inner tag
 *   delay     — optional extra delay in seconds
 *   children  — the text / JSX content
 */
export default function RevealText({
  children,
  className = '',
  delay = 0,
  as: Tag = 'h2',
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <div ref={ref} className="reveal-clip">
      <motion.div
        initial={{ y: '108%', filter: 'blur(6px)' }}
        animate={inView ? { y: '0%', filter: 'blur(0px)' } : {}}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        <Tag className={className}>{children}</Tag>
      </motion.div>
    </div>
  );
}
