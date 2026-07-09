import { motion } from 'framer-motion';
import { Linkedin, Github, Instagram, Code, Cpu, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';

const ABOUT_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  'url': 'https://rewritelabs.vercel.app/about',
  'mainEntity': {
    '@type': 'Person',
    '@id': 'https://rewritelabs.vercel.app/#person',
    'name': 'M. Adhitya',
    'alternateName': ['Adhitya', 'M Adhitya', 'Muthu Adithya'],
    'jobTitle': 'AI Engineer & Builder',
    'description': 'M. Adhitya is a software engineer and the founder of Rewrite Labs — a personal studio, not a company or startup. CS Engineer specializing in Autonomous Systems and Generative AI. Built 8 live AI SaaS tools solo, bootstrapped, no VC. Published author whose book reached 3,000+ engineers. Microsoft Certified. Featured in BeerBiceps SkillHouse.',
    'url': 'https://rewritelabs.vercel.app/about',
    'image': {
      '@type': 'ImageObject',
      'url': 'https://rewritelabs.vercel.app/founder.jpeg',
      'width': 800,
      'height': 800,
      'caption': 'M. Adhitya — Founder of Rewrite Labs',
    },
    'sameAs': [
      'https://www.linkedin.com/in/loveadhitya/',
      'https://github.com/iamadhitya1',
      'https://www.instagram.com/iamadhitya1/',
      'https://dev.to/iamadhitya',
      'https://medium.com/@m_adhitya_',
      'https://rewritelabs.vercel.app',
    ],
    'worksFor': {
      '@type': 'Organization',
      'name': 'Rewrite Labs',
      'url': 'https://rewritelabs.vercel.app',
    },
    'knowsAbout': [
      'Artificial Intelligence', 'Generative AI', 'Autonomous Systems',
      'React', 'Node.js', 'AI Product Development', 'SaaS', 'Large Language Models',
    ],
    'award': 'Featured in BeerBiceps SkillHouse — Creators who explain AI in easy language',
  },
};

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardIn = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function About() {
  return (
    <div className="dark-page">

      <SEO
        title="About M. Adhitya — AI Engineer & Builder at Rewrite Labs"
        description="M. Adhitya — AI engineer, published author. Built 8 live AI tools, reached 3,000+ engineers, runs Rewrite Labs personal studio. Featured in BeerBiceps SkillHouse."
        path="/about"
        jsonLd={ABOUT_JSON_LD}
      />

      {/* ── PAGE HEADER ── */}
      <section className="page-header-section">
        <div className="section-container">
          <div className="terminal-prefix small">// THE BUILDER</div>
          <h1 className="page-hero-title">About</h1>
          <p className="page-hero-subtitle">
            One engineer. One lab. Eight tools and counting.
          </p>
        </div>
      </section>

      {/* ── FOUNDER ── */}
      <motion.section
        className="founder-section"
        style={{ borderTop: 'none' }}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <div className="founder-container">

          {/* Text */}
          <div className="founder-content">
            <div className="terminal-prefix small">// M. ADHITYA</div>
            <h2 className="section-title">M. Adhitya</h2>
            <div className="founder-tags">
              {['CS Engineer', 'AI Researcher', 'Published Author', 'Builder'].map((tag) => (
                <span key={tag} className="founder-tag">{tag}</span>
              ))}
            </div>

            <p className="founder-bio">
              I build AI tools that solve problems I've lived — not tools built for a pitch deck.
              Rewrite Labs is my personal studio, not a company or startup. Specializing in Autonomous
              Systems and Generative AI, I shipped 8 live products solo, wrote a book that reached
              3,000+ engineers, and built this from scratch with no funding and no team.
            </p>

            <p className="founder-sub-bio">
              Every tool at Rewrite Labs has a free tier because I believe the best way to build trust
              is to be genuinely useful first. No paywalls blocking your first step — just tools that work.
            </p>

            <div className="founder-badges">
              <div className="badge"><Code size={13} /> AI Engineer</div>
              <div className="badge"><Cpu size={13} /> Microsoft Certified</div>
            </div>

            <div className="founder-stats">
              <div className="founder-stat">
                <span className="founder-stat-num">8</span>
                <span className="founder-stat-label">Tools Live</span>
              </div>
              <div className="founder-stat">
                <span className="founder-stat-num">3K+</span>
                <span className="founder-stat-label">Engineers Reached</span>
              </div>
              <div className="founder-stat">
                <span className="founder-stat-num">1</span>
                <span className="founder-stat-label">Person. No VC.</span>
              </div>
            </div>

            <div className="founder-cta-row">
              <a
                href="https://www.linkedin.com/in/loveadhitya/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ textDecoration: 'none' }}
              >
                <Linkedin size={16} /> Connect on LinkedIn
              </a>
              <a
                href="https://github.com/iamadhitya1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ textDecoration: 'none' }}
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href="https://www.instagram.com/iamadhitya1/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ textDecoration: 'none' }}
              >
                <Instagram size={16} /> Instagram
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="founder-image-wrapper">
            <div className="founder-card">
              <img
                src="/founder.jpeg"
                alt="M. Adhitya"
                className="founder-img"
                width="900"
                height="900"
                fetchPriority="high"
                decoding="async"
              />
              <div className="corner-tl" />
              <div className="corner-br" />
            </div>
          </div>

        </div>
      </motion.section>

      {/* ── RECOGNITION ── */}
      <motion.section
        className="recognition-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="section-container">
          <div className="section-header">
            <div className="terminal-prefix small">// PRESS & RECOGNITION</div>
            <h2 className="section-title">Featured In</h2>
          </div>
          <div className="recognition-grid">
            <motion.div className="recognition-card" variants={cardIn} whileHover={{ scale: 1.02 }}>
              <p className="recognition-source">BeerBiceps SkillHouse</p>
              <blockquote className="recognition-quote">
                "M Adhitya simplifies complex AI topics and shares their human impact with a wide audience."
              </blockquote>
              <div className="recognition-meta">
                <span className="recognition-date">September 2025</span>
                <a
                  href="https://www.beerbicepsskillhouse.in/post/creators-who-explain-ai-in-easy-language"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="recognition-link"
                >
                  Read the feature <ExternalLink size={13} />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* ── BOOK CALLOUT ── */}
      <motion.section
        className="book-callout"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="book-callout-inner">
          <img
            src="https://customer-assets.emergentagent.com/job_254b1444-d0b6-48a8-b887-8c886b299ed3/artifacts/y7djocrd_cover_book.png"
            alt="The Rewrite — by M. Adhitya"
            className="book-callout-img"
          />
          <div className="book-callout-text">
            <p className="terminal-prefix small">// THE BOOK</p>
            <h3 className="book-callout-title">The Rewrite — v1.0</h3>
            <p className="book-callout-desc">
              A 70-page manual with 12 real stories of engineers who broke free from the default path.
              Written by M. Adhitya. The book that started the lab.
            </p>
            <button
              onClick={() => window.open('https://topmate.io/m_adhitya/1868094', '_blank')}
              className="btn-secondary"
            >
              Get the Book <ExternalLink size={16} />
            </button>
          </div>
        </div>
      </motion.section>

      {/* ── SUPPORT ── */}
      <motion.section
        className="support-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="section-container">
          <div className="support-inner">
            <div>
              <div className="terminal-prefix small">// SUPPORT THE LAB</div>
              <h2 className="support-title">Building 8 live AI apps solo, in college, without permission.</h2>
              <p className="support-body">
                If any tool saved you time, fixed a contract, or helped you ship — a coffee goes a long way.
                Every supporter gets their name in the GitHub profile README.
              </p>
            </div>
            <a
              href="https://buymeacoffee.com/m_adhitya_"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary bmc-btn"
              style={{ textDecoration: 'none', flexShrink: 0 }}
            >
              ☕ Buy Me a Chai — $5
            </a>
          </div>
        </div>
      </motion.section>

    </div>
  );
}
