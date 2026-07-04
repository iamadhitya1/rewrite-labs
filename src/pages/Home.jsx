import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ExternalLink, Zap, Github,
  FileWarning, MessageSquareWarning, Eye,
  BookOpen, BarChart2, LayoutDashboard,
  Utensils, Heart,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { LIBRARIES } from '../data/libraries';
import SEO from '../components/SEO';
import MagneticButton from '../components/MagneticButton';
import RevealText from '../components/RevealText';

const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://rewritelabs.vercel.app/#website',
      'url': 'https://rewritelabs.vercel.app',
      'name': 'Rewrite Labs',
      'description': 'Rewrite Labs is M. Adhitya\'s personal studio — a collection of free AI tools for engineers and builders. Not a company or startup.',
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
      'description': 'Rewrite Labs is M. Adhitya\'s personal studio — AI tools that remove the specific friction costing engineers most. Not a company or startup. Free to start.',
      'founder': { '@id': 'https://rewritelabs.vercel.app/#person' },
      'sameAs': [
        'https://www.linkedin.com/in/loveadhitya/',
        'https://github.com/iamadhitya1',
      ],
    },
    {
      '@type': 'Person',
      '@id': 'https://rewritelabs.vercel.app/#person',
      'name': 'M. Adhitya',
      'alternateName': ['Adhitya', 'M Adhitya', 'Muthu Adithya'],
      'jobTitle': 'AI Engineer & Builder',
      'description': 'M. Adhitya is a software engineer and the founder of Rewrite Labs, specialising in building open-source AI libraries and SaaS tools. He ships AI tools for engineers and publishes at the intersection of engineering, AI, and human psychology.',
      'url': 'https://rewritelabs.vercel.app',
      'image': {
        '@type': 'ImageObject',
        'url': 'https://rewritelabs.vercel.app/founder.jpeg',
        'width': 800,
        'height': 800,
        'caption': 'M. Adhitya — Founder of Rewrite Labs',
      },
      'email': 'muthuadithya999@gmail.com',
      'sameAs': [
        'https://www.linkedin.com/in/loveadhitya/',
        'https://github.com/iamadhitya1',
        'https://dev.to/iamadhitya',
        'https://medium.com/@m_adhitya_',
        'https://twitter.com/rewritelabshq',
        'https://rewritelabs.vercel.app',
      ],
      'knowsAbout': ['Artificial Intelligence', 'Software Engineering', 'SaaS', 'Open Source', 'Large Language Models', 'React', 'Python'],
      'worksFor': { '@id': 'https://rewritelabs.vercel.app/#organization' },
    },
    {
      '@type': 'WebPage',
      '@id': 'https://rewritelabs.vercel.app/#webpage',
      'url': 'https://rewritelabs.vercel.app',
      'name': 'Free AI Tools for Engineers — Rewrite Labs',
      'isPartOf': { '@id': 'https://rewritelabs.vercel.app/#website' },
      'about': { '@id': 'https://rewritelabs.vercel.app/#organization' },
    },
    {
      '@type': 'FAQPage',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'Is the free tier actually free or is it a trial?',
          'acceptedAnswer': { '@type': 'Answer', 'text': 'Permanently free — not a 7-day trial, not a watermarked output. Use it as long as you want with no credit card required.' },
        },
        {
          '@type': 'Question',
          'name': 'Do you store my documents or messages?',
          'acceptedAnswer': { '@type': 'Answer', 'text': 'No. Documents are parsed in your browser. Messages are never logged. Webcam data is never transmitted. Your data stays yours.' },
        },
        {
          '@type': 'Question',
          'name': 'Why not just use ChatGPT for this?',
          'acceptedAnswer': { '@type': 'Answer', 'text': 'ChatGPT does everything passably. These tools do one thing exceptionally — built specifically for engineers, with the right context, the right output format, and real free tiers.' },
        },
        {
          '@type': 'Question',
          'name': 'Do the tools work on mobile?',
          'acceptedAnswer': { '@type': 'Answer', 'text': 'Yes. All tools are browser-based and work on mobile. Some features like webcam-based focus detection work best on desktop.' },
        },
        {
          '@type': 'Question',
          'name': 'How much does Pro cost?',
          'acceptedAnswer': { '@type': 'Answer', 'text': 'Individual tools start at ₹199/month. The Rewrite Labs Pro bundle covers all 8 tools at ₹599/month or ₹3,999/year (₹333/month billed annually).' },
        },
      ],
    },
  ],
};

/* ─── animation presets ──────────────────────────────────── */
const cinematicFade = {
  hidden:  { opacity: 0, y: 56, filter: 'blur(14px)' },
  visible: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] },
  },
};
const staggerMed = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const cardCinematic = {
  hidden:  { opacity: 0, y: 28, scale: 0.97, filter: 'blur(8px)' },
  visible: {
    opacity: 1, y: 0, scale: 1, filter: 'blur(0px)',
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};
const wordSlide = {
  hidden:  { opacity: 0, y: 28, filter: 'blur(10px)' },
  visible: (i) => ({
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.65, delay: 0.15 + i * 0.075, ease: [0.16, 1, 0.3, 1] },
  }),
};

/* ─── hero title words ───────────────────────────────────── */
const TITLE_LINE1 = ['Stop', 'losing', 'to', 'problems'];
const TITLE_LINE2 = ['AI', 'tools', 'solve', 'in', 'seconds.'];

/* ─── animated counter ───────────────────────────────────── */
function CountUp({ to, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (to <= 10) {
      const t = setTimeout(() => setVal(to), 300);
      return () => clearTimeout(t);
    }
    const duration = to > 500 ? 1800 : 1000;
    const startTime = performance.now();
    let rafId;
    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * to));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, to]);

  const formatted = to >= 1000 ? val.toLocaleString() : val;
  return <span ref={ref}>{prefix}{formatted}{suffix}</span>;
}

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
  {
    Icon: Utensils,
    label: 'The Nutrition Problem',
    body: "You know you should eat better. But logging every meal in an app feels like a second job, so you quit after two days and go back to guessing.",
    tool: 'Sage',
  },
  {
    Icon: Heart,
    label: 'The Support Problem',
    body: "You need someone to talk to — a mentor, a study buddy, someone to vent to. But access is expensive, inconvenient, or just too vulnerable to ask for.",
    tool: 'Nura',
  },
];

/* ─── component ─────────────────────────────────────────── */
export default function Home() {
  return (
    <div className="dark-page">

      <SEO
        title="Free AI Tools for Engineers & Builders"
        description="Eight free AI tools for engineers — understand any contract, fix your tone before you send, stay focused while you build, and turn data into decisions. Free to start, every tool."
        path="/"
        jsonLd={HOME_JSON_LD}
      />

      {/* ═══════════════════════════════════════
          HERO
      ═══════════════════════════════════════ */}
      <section className="hero-section">

        {/* Ambient background orbs */}
        <div className="hero-orbs" aria-hidden="true">
          <motion.div
            className="hero-orb hero-orb--1"
            animate={{ x: [0, 60, 0], y: [0, -40, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="hero-orb hero-orb--2"
            animate={{ x: [0, -50, 0], y: [0, 60, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          />
          <motion.div
            className="hero-orb hero-orb--3"
            animate={{ x: [0, 35, 0], y: [0, 35, 0], scale: [1, 0.88, 1] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
          />
        </div>

        <div className="hero-centered" style={{ position: 'relative', zIndex: 1 }}>

          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            // REWRITE LABS · AI TOOLS FOR ENGINEERS
          </motion.div>

          <motion.h1
            className="hero-title"
            initial="hidden"
            animate="visible"
          >
            <span className="hero-title-line">
              {TITLE_LINE1.map((word, i) => (
                <motion.span
                  key={word}
                  className="hero-word"
                  custom={i}
                  variants={wordSlide}
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <br />
            <span className="hero-title-line">
              {TITLE_LINE2.map((word, i) => (
                <motion.span
                  key={word}
                  className="hero-word"
                  custom={TITLE_LINE1.length + i}
                  variants={wordSlide}
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            Wrong contracts. Wrong tone. Zero focus. Data that won't talk. Rewrite Labs builds
            focused artificial intelligence tools that remove these blockers — one problem at a time.
            <span className="hero-free-badge"> Free to start, every tool.</span>
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <MagneticButton>
              <Link to="/tools" className="btn-primary btn-large" style={{ textDecoration: 'none' }}>
                Try Any Tool Free <Zap size={20} />
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link to="/pricing" className="btn-secondary btn-large" style={{ textDecoration: 'none' }}>
                See Pro Pricing <ArrowRight size={18} />
              </Link>
            </MagneticButton>
          </motion.div>

          <motion.div
            className="hero-trust-bar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
          >
            <span className="hero-trust-item">
              <span className="hero-trust-num">3,000+</span> engineers
            </span>
            <span className="hero-trust-sep">·</span>
            <span className="hero-trust-item">
              <span className="hero-trust-num">8</span> tools live
            </span>
            <span className="hero-trust-sep">·</span>
            <span className="hero-trust-item">
              <span className="hero-trust-num">7</span> open source libraries
            </span>
            <span className="hero-trust-sep">·</span>
            <span className="hero-trust-item">
              <span className="hero-trust-num">0</span> data stored
            </span>
            <span className="hero-trust-sep">·</span>
            <span className="hero-trust-item">
              <span className="hero-trust-num">100%</span> bootstrapped
            </span>
          </motion.div>

        </div>
      </section>

      {/* ═══════════════════════════════════════
          MARQUEE TICKER
      ═══════════════════════════════════════ */}
      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          {[...Array(2)].map((_, pass) =>
            [
              { name: 'Unclause',    desc: 'AI Contract Reviewer' },
              { name: 'Sage',        desc: 'Health & Nutrition Coach' },
              { name: 'DataPulse',   desc: 'Data Intelligence' },
              { name: 'ToneFix',     desc: 'AI Tone Fixer' },
              { name: 'FocusVision', desc: 'AI Focus Tool' },
              { name: 'Lectura.AI',  desc: 'Read & Retain' },
              { name: 'Rewrite OS',  desc: 'Execution System' },
              { name: 'Nura',        desc: 'AI Companion' },
            ].map((item) => (
              <span className="marquee-item" key={`${pass}-${item.name}`}>
                <span className="marquee-dot">✦</span>
                <span className="marquee-name">{item.name}</span>
                <span className="marquee-desc">{item.desc}</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* ═══════════════════════════════════════
          ABOUT / SEMANTIC SEO SECTION
      ═══════════════════════════════════════ */}
      <motion.section
        className="about-seo-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={cinematicFade}
        aria-label="About Rewrite Labs AI tools"
      >
        <div className="section-container">
          <div className="about-seo-inner">
            <div className="about-seo-col">
              <h2 className="about-seo-heading">What is Rewrite Labs?</h2>
              <p className="about-seo-body">
                Rewrite Labs is a suite of free <strong>AI SaaS tools</strong> built for engineers and builders.
                Each tool is powered by <strong>artificial intelligence</strong> — specifically large language models
                and generative AI — to automate the friction that slows you down: contract review, tone checking,
                focus tracking, data analysis, and more. Unlike generic <strong>SaaS</strong> platforms built as
                software as a service for the broadest audience, every AI SaaS tool here does one job
                exceptionally well. Artificial intelligence delivered as software as a service means you
                get the power of a dedicated AI model with zero setup — no API keys, no local models,
                no configuration. Just open the SaaS tool and use it. Artificial intelligence
                should reduce friction, not add it. That's the founding principle of Rewrite Labs.
              </p>
            </div>
            <div className="about-seo-col">
              <h2 className="about-seo-heading">How does the AI work?</h2>
              <p className="about-seo-body">
                Each <strong>AI SaaS tool</strong> uses <strong>natural language processing</strong> (NLP)
                and large language model inference to understand your documents, messages, and data.
                Generative AI enables human-like analysis without requiring you to prompt-engineer or
                interpret raw model outputs. These SaaS applications handle all of that — you just get
                the answer. No data stored, no training on your inputs. Artificial intelligence that
                actually serves the user rather than harvesting them is the core design principle behind
                every SaaS tool in Rewrite Labs. Unlike general-purpose AI platforms or bloated SaaS
                suites, each tool is a narrow artificial intelligence application solving exactly one
                problem — which is why each SaaS tool performs significantly better than a
                general-purpose AI assistant on its target task.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════
          PROBLEMS STRIP
      ═══════════════════════════════════════ */}
      <motion.section
        className="problems-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={cinematicFade}
      >
        <div className="section-container">
          <div className="problems-header">
            <div className="terminal-prefix small">// SOUND FAMILIAR?</div>
            <RevealText className="section-title">You've been here before.</RevealText>
            <p className="problems-subhead">
              Each of these has cost engineers time, money, or a career opportunity.
              There's a free tool for every one of them — right here.
            </p>
          </div>

          <motion.div className="problems-grid" variants={staggerMed}>
            {PROBLEMS.map(({ Icon, label, body, tool }) => (
              <motion.div
                key={label}
                className="problem-card"
                variants={cardCinematic}
                whileHover={{ y: -6, transition: { duration: 0.22, ease: 'easeOut' } }}
              >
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
        viewport={{ once: true, amount: 0.1 }}
        variants={cinematicFade}
      >
        <div className="section-container">
          <div className="home-tools-header">
            <div className="terminal-prefix small">// THE LAB</div>
            <RevealText className="section-title">Eight tools. Eight real problems.</RevealText>
          </div>

          <motion.div className="home-tools-grid" variants={staggerMed}>
            {PRODUCTS.map((p) => (
              <motion.a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="home-tool-card"
                variants={cardCinematic}
                whileHover={{ y: -7, transition: { duration: 0.22, ease: 'easeOut' } }}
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
          PRICING ANCHOR STRIP
      ═══════════════════════════════════════ */}
      <div className="home-pricing-strip">
        <div className="home-pricing-strip-inner">
          <span className="home-pricing-strip-text">
            <span className="home-pricing-strip-accent">Free forever.</span>
            {' '}Pro when you need it.
            <span className="home-pricing-strip-price"> ₹199/month per tool · ₹333/month for all 8.</span>
          </span>
          <Link to="/pricing" className="home-pricing-strip-link">
            See plans <ArrowRight size={12} />
          </Link>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          OPEN SOURCE TEASER
      ═══════════════════════════════════════ */}
      <motion.section
        className="home-oss-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={cinematicFade}
      >
        <div className="section-container">
          <div className="home-oss-header">
            <div className="terminal-prefix small">// OPEN SOURCE</div>
            <RevealText className="section-title">7 libraries. Yours to use.</RevealText>
            <p className="home-oss-subtitle">
              React components and Python packages extracted from the same apps you use here.
              MIT licensed, published on npm and PyPI.
            </p>
          </div>

          <motion.div className="home-oss-grid" variants={staggerMed}>
            {LIBRARIES.map((lib) => (
              <motion.a
                key={lib.id}
                href={lib.github}
                target="_blank"
                rel="noopener noreferrer"
                className="home-oss-card"
                variants={cardCinematic}
                whileHover={{ y: -5, transition: { duration: 0.22, ease: 'easeOut' } }}
              >
                <div className="home-oss-card-top">
                  <span className={`oss-lang-badge oss-lang-badge--${lib.lang}`}>
                    {lib.lang === 'react' ? 'React' : 'Python'}
                  </span>
                  {lib.isTemplate && <span className="oss-template-tag">template</span>}
                </div>
                <div className="home-oss-card-name">{lib.name}</div>
                {lib.install && (
                  <div className="home-oss-install">
                    <span className="oss-install-prompt">$</span> {lib.install}
                  </div>
                )}
              </motion.a>
            ))}
          </motion.div>

          <div className="home-oss-footer">
            <Link to="/open-source" className="btn-secondary" style={{ textDecoration: 'none' }}>
              View all libraries <ArrowRight size={16} />
            </Link>
            <a
              href="https://github.com/iamadhitya1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ textDecoration: 'none' }}
            >
              <Github size={16} /> GitHub
            </a>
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
        viewport={{ once: true, amount: 0.15 }}
        variants={cinematicFade}
      >
        <div className="section-container">
          <div className="proof-inner">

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

            <motion.div className="proof-stats" variants={staggerMed}>
              {[
                { numValue: 8,    prefix: '',  suffix: '',  label: 'AI Tools Live',     sub: 'all free to start' },
                { numValue: 3000, prefix: '',  suffix: '+', label: 'Engineers Reached', sub: 'and growing' },
                { numValue: 333,  prefix: '₹', suffix: '',  label: 'All 8 Tools',       sub: 'billed yearly' },
                { numValue: 1,    prefix: '',  suffix: '',  label: 'Person. Zero VC.',  sub: '100% bootstrapped' },
              ].map((s) => (
                <motion.div key={s.label} className="proof-stat" variants={cardCinematic}>
                  <span className="proof-stat-num">
                    <CountUp to={s.numValue} prefix={s.prefix} suffix={s.suffix} />
                  </span>
                  <span className="proof-stat-label">{s.label}</span>
                  <span className="proof-stat-sub">{s.sub}</span>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════ */}
      <motion.section
        className="testimonials-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={cinematicFade}
      >
        <div className="section-container">
          <div className="testimonials-header">
            <div className="terminal-prefix small">// WHAT PEOPLE SAY</div>
            <RevealText className="section-title">Real messages. Real people.</RevealText>
          </div>

          <motion.div className="testimonials-grid" variants={staggerMed}>
            {[
              {
                quote: "Very handy and useful.",
                name: "Prasanna",
                context: "tried Unclause",
                source: "WhatsApp",
              },
              {
                quote: "So good.",
                name: "Senthilkumar",
                context: "tried Unclause",
                source: "WhatsApp",
              },
              {
                quote: "Versatile app! Super useful in today's time.",
                name: "Vaishnavi",
                context: "about Rewrite Labs",
                source: "WhatsApp",
              },
              {
                quote: "It already looks bomb as hell. The vibes are good, layout is clean, I can read clearly — 100/10.",
                name: "Anonymous (requested)",
                context: "about Rewrite Labs",
                source: "WhatsApp",
              },
            ].map((t) => (
              <motion.div
                key={t.name}
                className="testimonial-card"
                variants={cardCinematic}
                whileHover={{ y: -5, transition: { duration: 0.22, ease: 'easeOut' } }}
              >
                <p className="testimonial-quote">"{t.quote}"</p>
                <div className="testimonial-meta">
                  <span className="testimonial-name">{t.name}</span>
                  <span className="testimonial-sep">·</span>
                  <span className="testimonial-context">{t.context}</span>
                </div>
                <span className="testimonial-source">via {t.source}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════
          TRUST PILLARS
      ═══════════════════════════════════════ */}
      <motion.section
        className="trust-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={cinematicFade}
      >
        <div className="section-container">
          <div className="trust-header">
            <div className="terminal-prefix small">// WHY REWRITE LABS</div>
            <RevealText className="section-title">Not another generic AI assistant.</RevealText>
          </div>
          <motion.div className="trust-grid" variants={staggerMed}>
            {[
              {
                num: '01',
                title: 'Built from lived experience',
                body: 'Every tool exists because I hit the problem first. No features built for a pitch deck — just problems, and the cleanest fix possible.',
              },
              {
                num: '02',
                title: 'Specific beats general',
                body: "Generic AI assistants and SaaS tools do everything passably. These artificial intelligence tools do one thing exceptionally. The difference shows the moment you use them on a real problem.",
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
              <motion.div
                key={item.num}
                className="trust-card"
                variants={cardCinematic}
                whileHover={{ y: -5, transition: { duration: 0.22, ease: 'easeOut' } }}
              >
                <span className="trust-num">{item.num}</span>
                <h3 className="trust-title">{item.title}</h3>
                <p className="trust-body">{item.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════
          FOUNDER SECTION
      ═══════════════════════════════════════ */}
      <motion.section
        className="home-founder-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={cinematicFade}
      >
        <div className="section-container">
          <div className="home-founder-inner">
            <div className="home-founder-img-wrap">
              <div className="founder-card" style={{ height: 320 }}>
                <div className="corner-tl" />
                <div className="corner-br" />
                <img src="/founder.jpeg" alt="M. Adhitya — Rewrite Labs" className="founder-img" />
              </div>
            </div>
            <div className="home-founder-content">
              <div className="terminal-prefix small">// THE BUILDER</div>
              <RevealText className="section-title">
                Built by an engineer.<br />For engineers.
              </RevealText>
              <p className="home-founder-bio">
                M. Adhitya — builder behind Rewrite Labs, a personal studio (not a company, not a startup).
                Every tool here exists because I hit the problem first. No VC, no team, no pitch deck —
                just real friction, removed one tool at a time.
              </p>
              <div className="home-founder-stats">
                {[
                  { num: '8', label: 'Tools live' },
                  { num: '1', label: 'Builder' },
                  { num: '₹0', label: 'VC raised' },
                  { num: '100%', label: 'Bootstrapped' },
                ].map((s) => (
                  <div key={s.label} className="home-founder-stat">
                    <span className="home-founder-stat-num">{s.num}</span>
                    <span className="home-founder-stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
              <a
                href="https://www.linkedin.com/in/loveadhitya/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ textDecoration: 'none', alignSelf: 'flex-start' }}
              >
                <ExternalLink size={14} /> Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════
          FAQ
      ═══════════════════════════════════════ */}
      <motion.section
        className="home-faq-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={cinematicFade}
      >
        <div className="section-container">
          <div className="home-faq-header">
            <div className="terminal-prefix small">// FAQ</div>
            <RevealText className="section-title">Common questions.</RevealText>
          </div>
          <motion.div className="home-faq-grid" variants={staggerMed}>
            {[
              {
                q: 'Is the free tier actually free or is it a trial?',
                a: 'Permanently free — not a 7-day trial, not a watermarked output. Use it as long as you want. No credit card required.',
              },
              {
                q: 'Do you store my documents or messages?',
                a: 'No. Documents are parsed in your browser. Messages are never logged. Webcam data is never transmitted. Your data stays yours.',
              },
              {
                q: 'Why not just use ChatGPT for this?',
                a: 'ChatGPT does everything passably. These tools do one thing exceptionally — built for engineers, with the right context, the right output, and real free tiers.',
              },
              {
                q: 'Do the tools work on mobile?',
                a: 'Yes. All tools are browser-based and work on mobile. Webcam-based focus detection works best on desktop.',
              },
              {
                q: 'How much do Pro plans cost?',
                a: 'Individual tools start at ₹199/month. The Rewrite Labs Pro bundle covers all 8 tools at ₹599/month or ₹3,999/year (₹333/month). Pick what works for you.',
              },
              {
                q: 'Who builds and maintains these tools?',
                a: 'M. Adhitya — solo builder behind Rewrite Labs, a personal studio. No VC, no company, no team. Every tool exists because I hit the problem first.',
              },
            ].map((item) => (
              <motion.div key={item.q} className="home-faq-item" variants={cardCinematic}>
                <p className="home-faq-q">{item.q}</p>
                <p className="home-faq-a">{item.a}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════
          LONG-FORM EDITORIAL — SEO DEPTH
      ═══════════════════════════════════════ */}
      <section className="editorial-section" aria-label="Guide to AI tools for engineers">
        <div className="section-container">

          <div className="editorial-header">
            <div className="terminal-prefix small">// THE GUIDE</div>
            <h2 className="editorial-main-title">AI Tools for Engineers: A Complete Guide</h2>
            <p className="editorial-intro">
              Artificial intelligence has moved from research labs to the browser tab. This guide covers
              what modern AI tools actually do, how they differ from traditional software, and why
              purpose-built SaaS AI tools outperform general-purpose assistants for engineering work.
            </p>
          </div>

          <div className="editorial-body">

            <div className="editorial-block">
              <h3 className="editorial-h3">What is Artificial Intelligence?</h3>
              <p>
                Artificial intelligence (AI) refers to software systems that perform tasks which
                traditionally require human intelligence — understanding language, recognising patterns,
                making decisions from data, and generating new content. Modern AI is not a single
                technology. It encompasses machine learning, neural networks, computer vision, natural
                language processing (NLP), and the large language models (LLMs) that power tools like
                the ones in Rewrite Labs.
              </p>
              <p>
                What changed in the last five years is the scale of what AI models can do. Large
                language models and neural networks trained on large amounts of data can now understand
                context, follow complex instructions, and produce accurate, structured outputs — without
                being explicitly programmed for each task. This is what generative AI means in practice:
                models that generate useful outputs from a prompt, rather than just classifying or
                labelling existing data. Virtual assistants and AI agents built on this infrastructure
                can handle entire workflows end-to-end. Artificial intelligence has crossed from
                research curiosity into practical, daily infrastructure — and AI SaaS tools are the
                delivery mechanism making artificial intelligence accessible to every engineer.
              </p>
              <p>
                For engineers, this shift matters because it means entire categories of repetitive,
                language-heavy work — reading contracts, checking tone, summarising research, analysing
                data — can now be handled by an AI tool in seconds rather than hours.
              </p>
            </div>

            <div className="editorial-block">
              <h3 className="editorial-h3">What is a SaaS AI Tool?</h3>
              <p>
                Software as a service (SaaS) is a delivery model where software runs in the cloud and
                is accessed via a web browser — no installation, no local setup. When AI capabilities
                are delivered through this SaaS model, you get an AI SaaS tool: a web application that
                uses artificial intelligence on the backend to process your inputs and return intelligent
                outputs. SaaS AI tools are replacing entire categories of traditional desktop software
                because they update continuously, require no local compute, and improve automatically as
                the underlying AI models improve.
              </p>
              <p>
                Traditional software executes fixed logic. An AI SaaS tool uses a model — often a large
                language model or a fine-tuned neural network — to interpret your input and generate a
                response. This means the SaaS tool can handle variation, ambiguity, and context in ways
                that rule-based software cannot. You don't need to learn a query language or set up a
                pipeline. You describe what you want, and the AI SaaS tool figures out how to produce it.
              </p>
              <p>
                Rewrite Labs is built entirely on this model. Every tool is a SaaS application that uses
                AI — specifically large language models — to perform tasks that previously required manual
                effort, expert knowledge, or expensive human time. The SaaS delivery means every engineer
                gets the same fast, always-updated version with no setup required. This is what makes
                AI SaaS tools fundamentally different from traditional SaaS: the product improves without
                any action from you, because the intelligence layer is always learning and updating.
              </p>
            </div>

            <div className="editorial-block">
              <h3 className="editorial-h3">Why Purpose-Built AI Tools Beat General Assistants</h3>
              <p>
                General-purpose AI assistants like ChatGPT are remarkable. They can write code, draft
                emails, explain concepts, and do a thousand other things. But "can do everything" and
                "does this one thing well" are different. When you need to review a legal clause in an
                employment contract, a general assistant gives you a general answer. A tool built
                specifically for contract analysis — trained on the right context, outputting in the
                right format, flagging the right risk signals — gives you an actionable answer.
              </p>
              <p>
                The same logic applies across every engineering workflow. A focused AI tool for tone
                checking knows the difference between passive-aggressive, assertive, and professional
                register. A focused AI tool for data analysis knows how to turn a CSV into a visual
                summary without requiring you to write SQL or learn a BI platform. Purpose-built AI
                software applications are faster to use, more accurate on their target task, and far
                less likely to hallucinate on edge cases.
              </p>
              <p>
                This is what Rewrite Labs optimises for. Each tool is a single-purpose AI application
                that does one job better than a general assistant ever will — because the context,
                prompting, and output format are all tuned for that exact problem.
              </p>
            </div>

            <div className="editorial-block">
              <h3 className="editorial-h3">How Natural Language Processing Powers These Tools</h3>
              <p>
                Natural language processing (NLP) is the branch of artificial intelligence that enables
                machines to read, understand, and generate human language. Early NLP systems used
                hand-crafted rules and statistical models. Modern NLP is dominated by transformer-based
                large language models that learn linguistic patterns from large amounts of text data.
              </p>
              <p>
                In practice, NLP is what lets an AI tool read your employment contract and identify
                clauses that require human review. It's what allows a tone-checking tool to detect
                whether a message sounds passive-aggressive even when the words themselves seem neutral.
                It's what powers a study tool that can summarise a 40-page research paper into the five
                points most worth retaining.
              </p>
              <p>
                Every AI tool in Rewrite Labs runs on NLP at its core. The specific model, the
                system prompt, the output schema — all of it is engineered to extract maximum accuracy
                from natural language processing for that particular task. This is why these tools
                outperform a raw ChatGPT prompt on the same problem.
              </p>
            </div>

            <div className="editorial-block">
              <h3 className="editorial-h3">AI Tools vs. Traditional Software: What's Different?</h3>
              <p>
                Traditional software requires deterministic logic. Every input maps to a predictable
                output via explicit rules. This works well for tasks with fixed structure — scheduling,
                arithmetic, form validation. It breaks down the moment the task involves language,
                judgment, or variation.
              </p>
              <p>
                AI tools can handle the messy middle. They don't require human intelligence to be fully
                encoded in rules — they infer from patterns. A traditional software application cannot
                tell you whether the termination clause in your contract is unusually one-sided without
                a legal expert encoding every possible variation. An AI tool trained on large amounts of
                contract data can do this reliably in under ten seconds.
              </p>
              <p>
                The practical difference for engineers: AI SaaS tools enable machines to perform tasks
                that previously required human intelligence or expensive expert services. This expands
                what a solo builder or small team can accomplish without growing headcount.
              </p>
            </div>

            <div className="editorial-block">
              <h3 className="editorial-h3">Eight AI Tools. Eight Problems Removed.</h3>
              <p>
                Rewrite Labs ships eight free AI tools built specifically for the friction engineers
                hit every week. Each tool uses artificial intelligence — large language models,
                natural language processing, and generative AI — to automate a task that previously
                cost hours, expertise, or money.
              </p>
              <ul className="editorial-list">
                <li><strong>Unclause</strong> — AI contract reviewer. Upload any legal document and get plain-English analysis of every clause, flag, and risk. Powered by LLM-based NLP fine-tuned for legal language.</li>
                <li><strong>ToneFix</strong> — AI tone checker. Paste a message before you send it. Get an instant read on whether it lands as intended — professional, assertive, passive-aggressive — with a rewrite that fixes it.</li>
                <li><strong>FocusVision</strong> — AI focus tracker. Uses computer vision via your webcam to detect distraction in real time and hold you accountable to deep work sessions.</li>
                <li><strong>Lectura.AI</strong> — AI study tool. Upload research papers, textbooks, or long documents. Get compressed, retainable summaries and quiz questions generated by generative AI.</li>
                <li><strong>DataPulse</strong> — AI data analysis tool. Upload a CSV and get instant charts, summaries, and insights without writing a single line of SQL or code.</li>
                <li><strong>Rewrite OS</strong> — AI execution system. A personal productivity SaaS tool that uses AI to help you close the gap between your intentions and what actually ships.</li>
                <li><strong>Sage</strong> — AI nutrition coach. Describe what you ate in plain English. Get macro breakdowns, meal scores, and health insights — no logging apps, no manual entry.</li>
                <li><strong>Nura</strong> — AI companion. An AI model that functions as a mentor, study buddy, or support system — available any time, without the friction of asking a human.</li>
              </ul>
              <p>
                All eight tools are free to start. No credit card required. No trial period. Use them as
                long as they serve you — upgrade to Pro only when you need the higher limits.
              </p>
            </div>

            <div className="editorial-block">
              <h3 className="editorial-h3">AI SaaS vs. Traditional SaaS: Why It Matters</h3>
              <p>
                Most SaaS tools are just software delivered via the web. They replace a desktop app with
                a browser tab, but the logic inside is the same: deterministic, rule-based, and only as
                smart as the engineer who wrote it. AI SaaS tools are a different category entirely.
                The intelligence inside an AI SaaS product scales independently of the codebase —
                the AI models improve, and your SaaS tool improves with them, without a release cycle.
              </p>
              <p>
                This is the defining advantage of AI-native SaaS over traditional SaaS. A traditional
                SaaS tool for contract review requires a lawyer to encode every clause type and risk
                pattern. An AI SaaS tool understands contract language the same way a lawyer does —
                from exposure to thousands of contracts — and can reason about novel clauses it was
                never explicitly programmed to handle. The same logic applies across every category
                of AI SaaS: tone analysis SaaS, focus tracking SaaS, data intelligence SaaS, and
                nutrition coaching SaaS all benefit from the same shift from rules to reasoning.
              </p>
              <p>
                For the end user, AI SaaS means the tool gets better over time without you having
                to do anything. Traditional SaaS requires product teams to ship new features to
                handle new situations. AI SaaS handles new situations by default — the underlying
                AI model already understands context that no one explicitly programmed. This is why
                AI SaaS tools are compressing entire product roadmaps. Features that would take
                traditional SaaS teams months to build, AI SaaS tools can unlock with a single
                prompt change or a model upgrade. Rewrite Labs ships AI SaaS tools that operate
                on this principle: more intelligence, less configuration, better results.
              </p>
              <p>
                The pricing model is also changing. Traditional SaaS charged per seat because the
                marginal cost of a new user was fixed. AI SaaS tools carry inference costs that
                scale with usage — which is why freemium AI SaaS tiers exist: free usage up to a
                threshold, then a SaaS subscription for heavy users. Rewrite Labs follows this
                model: every AI SaaS tool is permanently free for light use, with a Pro SaaS tier
                at ₹199/month per tool or ₹333/month for all eight AI SaaS tools bundled.
              </p>
            </div>

            <div className="editorial-block">
              <h3 className="editorial-h3">Who Are These AI Tools Built For?</h3>
              <p>
                Rewrite Labs is built for engineers and builders — people who ship software, manage
                their own workflows, read their own contracts, and don't have a legal team, a
                nutritionist, or a personal coach on retainer. The tools assume technical literacy
                but require none of it to use. Every interface is browser-based, mobile-friendly, and
                designed to return a useful answer in under thirty seconds.
              </p>
              <p>
                Whether you're a solo founder reviewing a vendor agreement, a student trying to retain
                research papers faster, or a developer who sends too many emails that land wrong — there
                is a tool in this lab built for that specific problem. No enterprise tier required. No
                sales call. Just open the tool and use it.
              </p>
              <p>
                This is the core position of Rewrite Labs as an AI SaaS platform: artificial
                intelligence capabilities that used to require human intelligence or expensive software
                subscriptions, delivered free in a browser, built for the engineer who doesn't have
                time to waste on tools that almost work. Artificial intelligence is no longer a
                competitive advantage reserved for large companies — these SaaS tools put the same
                artificial intelligence capabilities in the hands of any individual engineer, for free.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          MANIFESTO TEASE
      ═══════════════════════════════════════ */}
      <motion.section
        className="home-manifesto-tease"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={cinematicFade}
      >
        <div className="manifesto-tease-inner">
          <div>
            <div className="terminal-prefix small">// THE PHILOSOPHY</div>
            <RevealText className="manifesto-tease-title">
              Talent is not the bottleneck.<br />Tooling is.
            </RevealText>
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
        viewport={{ once: true, amount: 0.2 }}
        variants={cinematicFade}
      >
        <div className="newsletter-container">
          <div className="terminal-prefix small">// FOLLOW THE BUILD</div>
          <RevealText className="newsletter-title">New tools ship from this lab.</RevealText>
          <p className="newsletter-description">
            No launch announcement posts. No waitlists. No hype.
            Just tools dropping when they're ready. Follow on LinkedIn to be first.
          </p>
          <div className="newsletter-cta-row">
            <a
              href="https://www.linkedin.com/in/loveadhitya/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-large"
            >
              <ExternalLink size={18} /> Follow on LinkedIn
            </a>
            <a
              href="https://dev.to/iamadhitya"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary btn-large"
            >
              Dev.to
            </a>
            <a
              href="https://medium.com/@m_adhitya_"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary btn-large"
            >
              Medium
            </a>
          </div>
        </div>
      </motion.section>

    </div>
  );
}
