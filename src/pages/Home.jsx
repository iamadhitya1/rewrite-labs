import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ExternalLink, Zap,
  FileWarning, MessageSquareWarning, Eye,
  BookOpen, BarChart2, LayoutDashboard,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import SEO from '../components/SEO';

const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://rewritelabs.vercel.app/#website',
      'url': 'https://rewritelabs.vercel.app',
      'name': 'Rewrite Labs',
      'description': 'Free AI tools for engineers and builders',
      'inLanguage': 'en-IN',
      'publisher': { '@id': 'https://rewritelabs.vercel.app/#organization' },
    },
    {
      '@type': 'Organization',
      '@id': 'https://rewritelabs.vercel.app/#organization',
      'name': 'Rewrite Labs',
      'url': 'https://rewritelabs.vercel.app',
      'logo': { '@type': 'ImageObject', 'url': 'https://rewritelabs.vercel.app/favicon.png' },
      'email': 'rewritelabshq@gmail.com',
      'description': 'AI-powered tools that remove the specific friction costing engineers most. Free to start.',
      'founder': {
        '@type': 'Person',
        'name': 'M. Adhitya',
        'jobTitle': 'AI Engineer & Solo Founder',
        'sameAs': 'https://www.linkedin.com/in/loveadhitya/',
      },
      'sameAs': ['https://www.linkedin.com/in/loveadhitya/'],
    },
    {
      '@type': 'WebPage',
      '@id': 'https://rewritelabs.vercel.app/#webpage',
      'url': 'https://rewritelabs.vercel.app',
      'name': 'Free AI Tools for Engineers — Rewrite Labs',
      'isPartOf': { '@id': 'https://rewritelabs.vercel.app/#website' },
      'about': { '@id': 'https://rewritelabs.vercel.app/#organization' },
    },
  ],
};

/* ─── animation presets ──────────────────────────────────── */
const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};
const stagger = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07 } },
};
const cardIn = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

/* ─── problems data ──────────────────────────────────────── */
const PROBLEMS = [
  {
    Icon: FileWarning,
    label: 'The Contract Problem',
    body: "You sign employment agreements, NDAs, and vendor contracts without understanding half of it — and just hope the risky parts are fine.",
    tool: 'Unclause',
  },
  {
    Icon: MessageSquareWarning,
    label: 'The Tone Problem',
    body: "You send a message and immediately think: \"that might have landed wrong.\" It costs you relationships, offers, and opportunities you never even find out you lost.",
    tool: 'ToneFix',
  },
  {
    Icon: Eye,
    label: 'The Focus Problem',
    body: "You sit down to build. Three hours pass. You've opened 40 tabs, replied to messages, and shipped nothing. The day is gone and the work isn't done.",
    tool: 'FocusVision',
  },
  {
    Icon: BookOpen,
    label: 'The Retention Problem',
    body: "You read research papers, textbooks, and long docs. An hour later you can barely explain what you read. The knowledge isn't sticking — and you know it.",
    tool: 'Lectura.AI',
  },
  {
    Icon: BarChart2,
    label: 'The Data Problem',
    body: "You have a spreadsheet full of numbers. You know the answer is in there. But turning rows of data into a decision takes longer than making the decision was worth.",
    tool: 'DataPulse',
  },
  {
    Icon: LayoutDashboard,
    label: 'The Execution Problem',
    body: "You have goals, ideas, and real ambition. But your habits, systems, and priorities are scattered — and the gap between what you intend and what you ship keeps widening.",
    tool: 'Rewrite OS',
  },
];

/* ─── component ─────────────────────────────────────────── */
export default function Home() {
  return (
    <div className="dark-page">

      <SEO
        title="Free AI Tools for Engineers & Builders"
        description="Six free AI tools for engineers — understand any contract, fix your tone before you send, stay focused while you build, and turn data into decisions. Free to start, every tool."
        path="/"
        jsonLd={HOME_JSON_LD}
      />

      {/* ═══════════════════════════════════════
          HERO
      ═══════════════════════════════════════ */}
      <motion.section
        className="hero-section"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <div className="hero-centered">
          <div className="hero-eyebrow">// REWRITE LABS · AI TOOLS FOR ENGINEERS</div>
          <h1 className="hero-title">
            Stop losing to problems<br />AI can solve in seconds.
          </h1>
          <p className="hero-subtitle">
            Wrong contracts. Wrong tone. Zero focus. Data that won't talk. Rewrite Labs builds
            the specific AI tools that remove these blockers — one problem at a time.
            <span className="hero-free-badge"> Free to start, every tool.</span>
          </p>

          <div className="hero-buttons">
            <a
              href="https://tonefix-rwl.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-large"
            >
              Try ToneFix Free <Zap size={20} />
            </a>
            <Link to="/tools" className="btn-secondary btn-large" style={{ textDecoration: 'none' }}>
              See All 6 Tools <ArrowRight size={18} />
            </Link>
          </div>

          <div className="hero-trust-bar">
            <span className="hero-trust-item">
              <span className="hero-trust-num">3,000+</span> engineers
            </span>
            <span className="hero-trust-sep">·</span>
            <span className="hero-trust-item">
              <span className="hero-trust-num">6</span> tools live
            </span>
            <span className="hero-trust-sep">·</span>
            <span className="hero-trust-item">
              <span className="hero-trust-num">0</span> data stored
            </span>
            <span className="hero-trust-sep">·</span>
            <span className="hero-trust-item">
              <span className="hero-trust-num">100%</span> bootstrapped
            </span>
          </div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════
          PROBLEMS STRIP — "You've been here before"
          This is the single most important section.
          It creates the recognition moment that makes
          a stranger say "yes, I need this."
      ═══════════════════════════════════════ */}
      <motion.section
        className="problems-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="section-container">
          <div className="problems-header">
            <div className="terminal-prefix small">// SOUND FAMILIAR?</div>
            <h2 className="section-title">You've been here before.</h2>
            <p className="problems-subhead">
              Each of these has cost engineers time, money, or a career opportunity.
              There's a free tool for every one of them — right here.
            </p>
          </div>

          <motion.div className="problems-grid" variants={stagger}>
            {PROBLEMS.map(({ Icon, label, body, tool }) => (
              <motion.div key={label} className="problem-card" variants={cardIn}>
                <div className="problem-icon-wrap">
                  <Icon size={18} className="problem-icon" />
                </div>
                <div className="problem-content">
                  <p className="problem-label">{label}</p>
                  <p className="problem-body">{body}</p>
                  <p className="problem-tool-tag">→ Solved by <span>{tool}</span></p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="problems-footer">
            <p className="problems-footer-line">
              Every tool above is free to start. No credit card. No commitment.
            </p>
            <Link to="/tools" className="btn-secondary" style={{ textDecoration: 'none' }}>
              See How Each Tool Works <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════
          TOOLS GRID
      ═══════════════════════════════════════ */}
      <motion.section
        className="home-tools-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="section-container">
          <div className="home-tools-header">
            <div className="terminal-prefix small">// THE LAB</div>
            <h2 className="section-title">Six tools. Six real problems.</h2>
          </div>

          <motion.div className="home-tools-grid" variants={stagger}>
            {PRODUCTS.map((p) => (
              <motion.a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="home-tool-card"
                variants={cardIn}
              >
                <div className="home-tool-meta">
                  <span className="home-tool-tag">{p.tag}</span>
                  {p.tier === 'freemium'
                    ? <span className="home-tool-pill home-tool-pill--pro">FREE + PRO {p.proPrice}</span>
                    : <span className="home-tool-pill home-tool-pill--free">FREE</span>
                  }
                </div>
                <div className="home-tool-name">{p.name}</div>
                <p className="home-tool-tagline">{p.tagline}</p>
                <div className="home-tool-cta">
                  Try free <ArrowRight size={12} />
                </div>
              </motion.a>
            ))}
          </motion.div>

          <div className="home-tools-footer">
            <Link to="/tools" className="btn-secondary" style={{ textDecoration: 'none' }}>
              Full breakdown of every tool <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════
          SOCIAL PROOF
      ═══════════════════════════════════════ */}
      <motion.section
        className="proof-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="section-container">
          <div className="proof-inner">

            {/* Quote */}
            <div className="proof-quote-block">
              <div className="terminal-prefix small">// PRESS & RECOGNITION</div>
              <blockquote className="proof-quote">
                "M Adhitya simplifies complex AI topics and shares their human impact with a wide audience."
              </blockquote>
              <div className="proof-quote-meta">
                <span className="proof-source">BeerBiceps SkillHouse</span>
                <span className="proof-source-sep">·</span>
                <a
                  href="https://www.beerbicepsskillhouse.in/post/creators-who-explain-ai-in-easy-language"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proof-source-link"
                >
                  Read the feature <ExternalLink size={11} />
                </a>
              </div>
            </div>

            {/* Stats */}
            <div className="proof-stats">
              {[
                { num: '6',      label: 'AI Tools Live',           sub: 'all free to start' },
                { num: '3,000+', label: 'Engineers Reached',       sub: 'and growing' },
                { num: '₹199',   label: 'Pro Starts At',           sub: 'per month' },
                { num: '1',      label: 'Person. Zero VC.',        sub: '100% bootstrapped' },
              ].map((s) => (
                <div key={s.label} className="proof-stat">
                  <span className="proof-stat-num">{s.num}</span>
                  <span className="proof-stat-label">{s.label}</span>
                  <span className="proof-stat-sub">{s.sub}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════
          TRUST PILLARS — Why this lab, not a generic AI tool
      ═══════════════════════════════════════ */}
      <motion.section
        className="trust-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="section-container">
          <div className="trust-header">
            <div className="terminal-prefix small">// WHY REWRITE LABS</div>
            <h2 className="section-title">Not another generic AI assistant.</h2>
          </div>
          <motion.div className="trust-grid" variants={stagger}>
            {[
              {
                num: '01',
                title: 'Built from lived experience',
                body: 'Every tool exists because the founder hit the problem first. No features built for a pitch deck — just problems, and the cleanest fix possible.',
              },
              {
                num: '02',
                title: 'Specific beats general',
                body: "ChatGPT can do everything passably. These tools do one thing exceptionally. The difference shows the moment you actually use them on a real problem.",
              },
              {
                num: '03',
                title: 'Free first. Always.',
                body: 'Every tool has a real free tier — not a 7-day trial, not a watermarked output. Use it, decide if it earns its place. Pay only when it does.',
              },
              {
                num: '04',
                title: 'Your data stays yours',
                body: "Documents parsed in your browser. Messages never logged. Webcam data never transmitted. The tools work for you — they don't harvest you.",
              },
            ].map((item) => (
              <motion.div key={item.num} className="trust-card" variants={cardIn}>
                <span className="trust-num">{item.num}</span>
                <h3 className="trust-title">{item.title}</h3>
                <p className="trust-body">{item.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════
          MANIFESTO TEASE
      ═══════════════════════════════════════ */}
      <motion.section
        className="home-manifesto-tease"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="manifesto-tease-inner">
          <div>
            <div className="terminal-prefix small">// THE PHILOSOPHY</div>
            <h2 className="manifesto-tease-title">
              Talent is not the bottleneck.<br />Tooling is.
            </h2>
            <p className="manifesto-tease-body">
              Read why Rewrite Labs exists, what it believes about AI and engineers,
              and where this is heading.
            </p>
          </div>
          <Link to="/manifesto" className="btn-secondary" style={{ textDecoration: 'none', flexShrink: 0 }}>
            Read the Manifesto <ArrowRight size={16} />
          </Link>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════
          FOLLOW CTA
      ═══════════════════════════════════════ */}
      <motion.section
        className="newsletter-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="newsletter-container">
          <div className="terminal-prefix small">// FOLLOW THE BUILD</div>
          <h2 className="newsletter-title">New tools ship from this lab.</h2>
          <p className="newsletter-description">
            No launch announcement posts. No waitlists. No hype.
            Just tools dropping when they're ready. Follow on LinkedIn to be first.
          </p>
          <a
            href="https://www.linkedin.com/in/loveadhitya/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary btn-large"
          >
            <ExternalLink size={18} /> Follow on LinkedIn
          </a>
        </div>
      </motion.section>

    </div>
  );
}
