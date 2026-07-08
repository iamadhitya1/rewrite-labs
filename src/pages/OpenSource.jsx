import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
import { LIBRARIES } from '../data/libraries';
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
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const reactLibs   = LIBRARIES.filter((l) => l.lang === 'react');
const pythonLibs  = LIBRARIES.filter((l) => l.lang === 'python');

const OSS_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Rewrite Labs Open Source Libraries',
  description: '7 MIT-licensed open source libraries by M. Adhitya — React components and Python packages published on npm and PyPI.',
  itemListElement: LIBRARIES.map((lib, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'SoftwareSourceCode',
      name: lib.name,
      description: lib.tagline,
      codeRepository: lib.github,
      programmingLanguage: lib.lang === 'react' ? 'JavaScript' : 'Python',
      license: 'https://opensource.org/licenses/MIT',
      author: { '@type': 'Person', name: 'M. Adhitya', url: 'https://rewritelabs.vercel.app/about' },
      ...(lib.registry ? { downloadUrl: lib.registry } : {}),
    },
  })),
};

export default function OpenSource() {
  return (
    <div className="dark-page">

      <SEO
        title="Open Source Libraries — Rewrite Labs"
        description="7 open source libraries by M. Adhitya — React components and Python packages. Free to use, MIT licensed, published on npm and PyPI."
        path="/open-source"
        jsonLd={OSS_JSON_LD}
      />

      {/* ── PAGE HEADER ── */}
      <section className="page-header-section">
        <div className="section-container">
          <div className="terminal-prefix small">// OPEN SOURCE</div>
          <h1 className="page-hero-title">Open Source</h1>
          <p className="page-hero-subtitle">
            7 libraries published on npm and PyPI. Free to use, MIT licensed.
            Built from the same problems the apps solve.
          </p>
          <a
            href="https://github.com/iamadhitya1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ marginTop: '24px', textDecoration: 'none' }}
          >
            <Github size={16} /> View all on GitHub
          </a>
        </div>
      </section>

      {/* ── REACT LIBRARIES ── */}
      <motion.section
        className="oss-group-section"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <div className="section-container">
          <div className="oss-group-header">
            <div className="terminal-prefix small">// REACT · NPM</div>
            <h2 className="section-title">React Libraries</h2>
            <p className="oss-group-subtitle">
              Components extracted from production apps. Drop in and ship.
            </p>
          </div>

          <motion.div className="oss-grid" variants={stagger}>
            {reactLibs.map((lib) => (
              <OSSCard key={lib.id} lib={lib} />
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ── PYTHON LIBRARIES ── */}
      <motion.section
        className="oss-group-section oss-group-section--alt"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="section-container">
          <div className="oss-group-header">
            <div className="terminal-prefix small">// PYTHON · PYPI</div>
            <h2 className="section-title">Python Libraries</h2>
            <p className="oss-group-subtitle">
              Research-backed utilities for AI and data pipelines. pip install and go.
            </p>
          </div>

          <motion.div className="oss-grid" variants={stagger}>
            {pythonLibs.map((lib) => (
              <OSSCard key={lib.id} lib={lib} />
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ── CONTRIBUTE CTA ── */}
      <motion.section
        className="home-manifesto-tease"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="manifesto-tease-inner">
          <div>
            <div className="terminal-prefix small">// CONTRIBUTE</div>
            <h2 className="manifesto-tease-title">
              Found a bug? Want to add something?
            </h2>
            <p className="manifesto-tease-body">
              All repos have a CONTRIBUTING.md. Issues and PRs are open. If it solves a real
              problem you've lived, it belongs here.
            </p>
          </div>
          <a
            href="https://github.com/iamadhitya1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ textDecoration: 'none', flexShrink: 0 }}
          >
            <Github size={16} /> Open GitHub <ArrowRight size={16} />
          </a>
        </div>
      </motion.section>

    </div>
  );
}

function OSSCard({ lib }) {
  return (
    <motion.div className="oss-card" variants={cardIn}>
      <div className="oss-card-top">
        <span className={`oss-lang-badge oss-lang-badge--${lib.lang}`}>
          {lib.lang === 'react' ? 'React' : 'Python'}
        </span>
        {lib.isTemplate && (
          <span className="oss-template-tag">template</span>
        )}
      </div>

      <div className="oss-card-name">{lib.name}</div>
      <p className="oss-card-tagline">{lib.tagline}</p>

      {lib.install ? (
        <div className="oss-install">
          <span className="oss-install-prompt">$</span> {lib.install}
        </div>
      ) : (
        <div className="oss-install oss-install--template">
          <span className="oss-install-prompt">git clone</span>{' '}
          github.com/iamadhitya1/{lib.id}
        </div>
      )}

      <div className="oss-card-footer">
        <a
          href={lib.github}
          target="_blank"
          rel="noopener noreferrer"
          className="oss-link"
        >
          <Github size={13} /> GitHub
        </a>
        {lib.registry && (
          <a
            href={lib.registry}
            target="_blank"
            rel="noopener noreferrer"
            className="oss-link"
          >
            <ExternalLink size={13} /> {lib.registryLabel}
          </a>
        )}
      </div>
    </motion.div>
  );
}
