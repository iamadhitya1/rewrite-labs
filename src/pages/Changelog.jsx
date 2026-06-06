import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { CHANGELOG } from '../data/changelog';

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};
const stagger = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const TYPE_LABELS = {
  release: 'LAUNCH',
  site:    'SITE',
  content: 'CONTENT',
  press:   'PRESS',
};

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', {
    year: 'numeric', month: 'long',
  });
}

export default function Changelog() {
  return (
    <div className="dark-page">

      <SEO
        title="Changelog — Rewrite Labs"
        description="What's been built, launched, and shipped at Rewrite Labs — tool launches, library releases, press, and site updates."
        path="/changelog"
      />

      {/* ── PAGE HEADER ── */}
      <section className="page-header-section">
        <div className="section-container">
          <div className="terminal-prefix small">// WHAT'S SHIPPED</div>
          <h1 className="page-hero-title">Changelog</h1>
          <p className="page-hero-subtitle">
            Every launch, release, and milestone — in order. No hype, just receipts.
          </p>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="changelog-section">
        <div className="section-container">
          <motion.div
            className="changelog-list"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            {CHANGELOG.map((entry, i) => (
              <motion.div key={i} className="changelog-entry" variants={fadeUp}>
                <div className="changelog-meta">
                  <span className={`changelog-type changelog-type--${entry.type}`}>
                    {TYPE_LABELS[entry.type] ?? entry.type.toUpperCase()}
                  </span>
                  <span className="changelog-date">{formatDate(entry.date)}</span>
                </div>
                <h2 className="changelog-title">{entry.title}</h2>
                <ul className="changelog-items">
                  {entry.items.map((item, j) => (
                    <li key={j} className="changelog-item">{item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

    </div>
  );
}
