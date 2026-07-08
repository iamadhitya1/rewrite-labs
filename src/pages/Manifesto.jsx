import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardIn = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const CARDS = [
  {
    tag: '01 — THE REAL PROBLEM',
    title: "Talent is not the bottleneck.",
    body: "You can architect systems, write clean code, and think in abstractions. But you've signed a contract you didn't fully read. You've sent a message that landed wrong. You've had 40 browser tabs open for three hours and shipped nothing. You've stared at a spreadsheet and still don't know what it's telling you. The problem isn't your ability. It's specific, solvable friction that nobody built tools to remove.",
  },
  {
    tag: '02 — THE OBSERVATION',
    title: "Every missed opportunity has a root cause.",
    body: "A tone-deaf email costs you the offer. A lease clause you didn't catch costs you thousands. Twenty-five minutes of real focus out of an eight-hour day costs you the project. These aren't character flaws — they're moments where the right tool, at the right time, would have changed the outcome. Most people shrug and move on. This lab decided to build instead.",
  },
  {
    tag: '03 — THE BUILD',
    title: "One rule: only build what you've lived.",
    body: "Every tool at Rewrite Labs started as a problem I hit personally — not a market gap identified in a spreadsheet. That's the only filter. If it wasn't a real, recurring frustration, it doesn't get built. No tools designed for a pitch deck. No features added to justify a price hike. Just the problem, and the cleanest fix possible.",
  },
  {
    tag: '04 — THE BET ON AI',
    title: "AI should handle the cognitive tax, not replace the thinking.",
    body: "Reading every risk clause so you don't have to. Catching the tone that would have burned the relationship. Structuring the lecture so you can focus on the ideas, not the transcription. Surfacing the insight buried in 10,000 rows of data. This is the right use of AI — not replacing judgment, but removing the overhead that prevents you from using yours.",
  },
  {
    tag: '05 — THE ACCESS MODEL',
    title: "Free to try. Pro only when it earns it.",
    body: "Paywalling people out before they've seen the value is a bad deal for everyone. Every Rewrite Labs tool has a free tier — no credit card, no commitment. Use it, see if it earns a place in your workflow. Pro exists for builders who go deep and need more power. Pay when it's worth it. Not before.",
  },
  {
    tag: '06 — THE FUTURE',
    title: "The lab ships when it's ready. That's the only promise.",
    body: "No roadmaps posted for engagement. No waitlists to manufacture hype. No announcements fishing for likes. The next tool is being built right now, on a real problem, by one person who refuses to ship something half-done. When it's ready, it'll be here. Until then — the eight tools already live are waiting to be useful.",
  },
];

export default function Manifesto() {
  return (
    <div className="dark-page">

      <SEO
        title="The Manifesto — Why These AI Tools Exist"
        description="Why Rewrite Labs builds AI tools for engineers. Talent is not the bottleneck — the right tooling is. Eight specific tools for the friction that costs engineers most."
        path="/manifesto"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Talent Is Not the Bottleneck — The Manifesto',
          description: 'Why Rewrite Labs builds AI tools for engineers. Talent is not the bottleneck — the right tooling is.',
          author: { '@type': 'Person', name: 'M. Adhitya', url: 'https://rewritelabs.vercel.app/about' },
          publisher: { '@type': 'Organization', name: 'Rewrite Labs', url: 'https://rewritelabs.vercel.app' },
          mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://rewritelabs.vercel.app/manifesto' },
        }}
      />

      {/* ── PAGE HEADER ── */}
      <section className="page-header-section">
        <div className="section-container">
          <div className="terminal-prefix small">// THE PHILOSOPHY</div>
          <h1 className="page-hero-title">The Manifesto</h1>
          <p className="page-hero-subtitle">
            Eight tools. One conviction. Here's why this lab exists and what it's actually trying to do.
          </p>
        </div>
      </section>

      {/* ── OPENING STATEMENT ── */}
      <motion.section
        className="manifesto-opening-section"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <div className="section-container">
          <p className="manifesto-opening">
            The smartest engineers in the room are still losing to contracts they didn't read,
            messages that landed wrong, workdays that evaporated, and data that never became decisions.
            That's not a talent problem.{' '}
            <span className="manifesto-opening-accent">That's a tooling problem.</span>{' '}
            Rewrite Labs exists to fix it — one tool at a time, starting with the problems that
            actually show up in real work.
          </p>
        </div>
      </motion.section>

      {/* ── MANIFESTO CARDS ── */}
      <motion.section
        className="why-section"
        style={{ borderTop: 'none', paddingTop: '0' }}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <div className="section-container">
          <motion.div className="manifesto-full-grid" variants={stagger}>
            {CARDS.map((card, i) => (
              <motion.div
                key={i}
                className="why-card"
                variants={cardIn}
                whileHover={{ borderColor: 'var(--brand-primary)', boxShadow: '0 8px 32px rgba(57,255,20,0.07)' }}
              >
                <span className="why-tag">{card.tag}</span>
                <h3 className="why-title">{card.title}</h3>
                <p className="why-body">{card.body}</p>
              </motion.div>
            ))}
          </motion.div>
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
            <p className="terminal-prefix small">// WHERE IT STARTED</p>
            <h3 className="book-callout-title">The Rewrite — v1.0</h3>
            <p className="book-callout-desc">
              The 70-page manual that launched the lab. 12 real stories of engineers who refused the default path.
              If the tools are the product, this book is the philosophy behind them.
            </p>
            <button
              onClick={() => window.open('https://topmate.io/m_adhitya/1868094', '_blank')}
              className="btn-secondary"
            >
              Read the Origin Story <ExternalLink size={16} />
            </button>
          </div>
        </div>
      </motion.section>

      {/* ── FOLLOW CTA ── */}
      <motion.section
        className="newsletter-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="newsletter-container">
          <div className="terminal-prefix small">// FOLLOW THE BUILD</div>
          <h2 className="newsletter-title">The lab keeps building.</h2>
          <p className="newsletter-description">
            New tools ship when they're ready. No waitlists, no launch theatrics.
            Follow on LinkedIn to see what comes next.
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
