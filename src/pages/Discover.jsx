import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { ECOSYSTEM, ECOSYSTEM_CATEGORIES } from '../data/ecosystem';
import SEO from '../components/SEO';

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cardIn = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const BADGE_STYLES = {
  'Open Source': { background: 'rgba(99,102,241,0.15)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.3)' },
  'Free':        { background: 'rgba(34,197,94,0.12)',  color: '#86efac', border: '1px solid rgba(34,197,94,0.25)' },
  'Freemium':    { background: 'rgba(234,179,8,0.12)',  color: '#fde68a', border: '1px solid rgba(234,179,8,0.25)' },
};

export default function Discover() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? ECOSYSTEM
    : ECOSYSTEM.filter((t) => t.category === active);

  return (
    <div className="dark-page">

      <SEO
        title="Discover AI Tools — Curated Picks from Rewrite Labs"
        description="A curated list of the best AI tools for builders, engineers, and solopreneurs — PentAGI, Mimo, Cursor, Perplexity, and more."
        path="/discover"
      />

      {/* ── PAGE HEADER ── */}
      <section className="page-header-section">
        <div className="section-container">
          <div className="terminal-prefix small">// ECOSYSTEM</div>
          <h1 className="page-hero-title">Discover</h1>
          <p className="page-hero-subtitle">
            The best AI tools we've actually used — curated for builders, engineers, and solopreneurs.
          </p>
        </div>
      </section>

      {/* ── FILTER TABS ── */}
      <section style={{ paddingTop: '48px' }}>
        <div className="section-container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '48px' }}>
            {ECOSYSTEM_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                style={{
                  padding: '6px 16px',
                  borderRadius: '999px',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  background: active === cat ? '#fff' : 'transparent',
                  color:      active === cat ? '#000' : 'rgba(255,255,255,0.55)',
                  border:     active === cat ? '1px solid #fff' : '1px solid rgba(255,255,255,0.15)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* ── GRID ── */}
          <motion.div
            key={active}
            className="tools-grid"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            {filtered.map((tool) => (
              <motion.div key={tool.id} className="tool-card" variants={cardIn}>

                {/* Category + badge row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div className="tool-tag">{tool.category}</div>
                  <span style={{
                    fontSize: '11px',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    fontWeight: 600,
                    letterSpacing: '0.03em',
                    ...(BADGE_STYLES[tool.badge] || BADGE_STYLES['Freemium']),
                  }}>
                    {tool.badge}
                  </span>
                </div>

                {/* Name + tagline */}
                <div className="tool-name" style={{ marginBottom: '8px' }}>{tool.name}</div>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', fontStyle: 'italic', marginBottom: '12px', lineHeight: 1.5 }}>
                  "{tool.tagline}"
                </p>

                {/* Description */}
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.65, flexGrow: 1 }}>
                  {tool.description}
                </p>

                {/* CTA */}
                <div className="tool-cta-row" style={{ marginTop: '20px' }}>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tool-launch"
                  >
                    Visit {tool.name} <ExternalLink size={13} />
                  </a>
                </div>

              </motion.div>
            ))}
          </motion.div>

          {/* Bottom note */}
          <motion.p
            style={{ textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontSize: '13px', marginTop: '64px', paddingBottom: '40px' }}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            Curated by Rewrite Labs — tools we actually use or find genuinely worth your time.
          </motion.p>

        </div>
      </section>

    </div>
  );
}
