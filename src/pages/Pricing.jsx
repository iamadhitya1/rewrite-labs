import { motion } from 'framer-motion';
import { Check, ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import SEO from '../components/SEO';

const PRICING_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  url: 'https://rewritelabs.vercel.app/pricing',
  name: 'Pricing — Rewrite Labs',
  description: 'All Pro plans at ₹199/month or ₹1,499/year. Every tool has a real free tier — no credit card required to start.',
};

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

const TOOL_PRICING = [
  {
    id: 'unclause',
    free:  ['2 risky clauses shown', '2 Q&As per contract', 'Plain English summary'],
    pro:   ['All clauses flagged HIGH / MEDIUM / LOW', 'Unlimited Q&A on any contract', 'Full plain English summary'],
  },
  {
    id: 'tonefix',
    free:  ['Up to 1,000 characters', 'Tone problem detection', '1 rewrite suggestion'],
    pro:   ['Up to 8,000 characters', 'Audience-aware rewrites (boss, client, HR…)', 'Full tone breakdown + alternatives'],
  },
  {
    id: 'focusvision',
    free:  ['25 minutes per day', 'Real-time distraction detection', 'Session focus score'],
    pro:   ['Unlimited sessions', 'Ghost Mode (stealth detection)', '90-day focus history'],
  },
  {
    id: 'lectura',
    free:  ['Limited analyses per day', 'PDF and DOCX upload', 'AI summary + Q&A'],
    pro:   ['Unlimited analyses', 'Audio file upload', 'Flashcards, quizzes + Markdown export'],
  },
  {
    id: 'datapulse',
    free:  ['Up to 1,000 rows', 'Core charts and metrics', 'Instant CSV / Excel upload'],
    pro:   ['Unlimited rows', 'All chart types', 'AI-powered insights + follow-up Q&A'],
  },
  {
    id: 'rewriteos',
    free:  ['Everything — fully free', 'Goal and habit frameworks', 'Career trajectory planning'],
    pro:   null,
  },
];

const FAQS = [
  {
    q: 'Is the free tier a trial?',
    a: 'No. Every free tier is permanent — not a 7-day trial, not a watermarked output. Use it as long as you want.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. No contracts, no lock-in. Cancel from your account settings whenever you want.',
  },
  {
    q: 'Is there a refund policy?',
    a: 'Yes — 7-day money-back guarantee on all Pro subscriptions, no questions asked. Email rewritelabshq@gmail.com.',
  },
  {
    q: 'Does Pro cover all tools?',
    a: 'Pro is per-tool. Each tool has its own ₹199/month plan. You only pay for the tools you actually use.',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'UPI, debit/credit cards, and net banking via Razorpay. All Indian payment methods supported.',
  },
];

export default function Pricing() {
  return (
    <div className="dark-page">

      <SEO
        title="Pricing — Free + Pro Plans"
        description="All Rewrite Labs Pro plans at ₹199/month or ₹1,499/year. Every tool has a real free tier with no credit card required."
        path="/pricing"
        jsonLd={PRICING_JSON_LD}
      />

      {/* ── HERO ── */}
      <motion.section
        className="pricing-hero"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <div className="section-container">
          <div className="pricing-hero-inner">
            <div className="terminal-prefix small">// PRICING</div>
            <h1 className="page-hero-title">Free to start. ₹199 when it earns it.</h1>
            <p className="page-hero-subtitle">
              Every tool has a real free tier. No credit card, no commitment.
              Upgrade only when the tool proves its worth.
            </p>
            <div className="pricing-hero-pills">
              <span className="pricing-pill pricing-pill--free">Free tier on every tool</span>
              <span className="pricing-pill pricing-pill--pro">Pro · ₹199/month or ₹1,499/year</span>
              <span className="pricing-pill pricing-pill--refund">7-day money-back guarantee</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── TOOL CARDS ── */}
      <motion.section
        className="pricing-tools-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="section-container">
          <motion.div className="pricing-grid" variants={stagger}>
            {TOOL_PRICING.map((tp) => {
              const product = PRODUCTS.find((p) => p.id === tp.id);
              if (!product) return null;
              return (
                <motion.div key={tp.id} className="pricing-card" variants={cardIn}>
                  <div className="pricing-card-header">
                    <span className="pricing-card-tag">{product.tag}</span>
                    <h3 className="pricing-card-name">{product.name}</h3>
                    <p className="pricing-card-tagline">{product.tagline}</p>
                  </div>

                  <div className="pricing-tiers">
                    {/* Free tier */}
                    <div className="pricing-tier">
                      <div className="pricing-tier-label">FREE</div>
                      <ul className="pricing-feature-list">
                        {tp.free.map((f, i) => (
                          <li key={i} className="pricing-feature-item">
                            <Check size={12} className="pricing-check" /> {f}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Pro tier */}
                    {tp.pro ? (
                      <div className="pricing-tier pricing-tier--pro">
                        <div className="pricing-tier-label">
                          PRO · <span className="pricing-tier-price">₹199/mo</span>
                        </div>
                        <ul className="pricing-feature-list">
                          {tp.pro.map((f, i) => (
                            <li key={i} className="pricing-feature-item">
                              <Check size={12} className="pricing-check pricing-check--pro" /> {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <div className="pricing-tier pricing-tier--free-only">
                        <div className="pricing-tier-label pricing-tier-label--accent">
                          100% FREE — ALWAYS
                        </div>
                        <p className="pricing-free-only-note">
                          No Pro tier. Built on the same philosophy that runs this lab.
                        </p>
                      </div>
                    )}
                  </div>

                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pricing-card-cta"
                  >
                    Try {product.name} free <ExternalLink size={13} />
                  </a>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* ── ANNUAL CALLOUT ── */}
      <motion.section
        className="pricing-annual-strip"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="section-container">
          <div className="pricing-annual-inner">
            <div>
              <div className="terminal-prefix small">// ANNUAL PLAN</div>
              <h2 className="pricing-annual-title">₹1,499/year — save ₹889</h2>
              <p className="pricing-annual-body">
                Pay once per year per tool. Same full Pro access, ~37% cheaper than monthly.
                Available inside each tool's settings.
              </p>
            </div>
            <Link to="/tools" className="btn-secondary" style={{ textDecoration: 'none', flexShrink: 0 }}>
              See all tools <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* ── FAQ ── */}
      <motion.section
        className="pricing-faq-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="section-container">
          <div className="pricing-faq-header">
            <div className="terminal-prefix small">// FAQ</div>
            <h2 className="section-title">Common questions.</h2>
          </div>
          <motion.div className="pricing-faq-list" variants={stagger}>
            {FAQS.map((faq, i) => (
              <motion.div key={i} className="pricing-faq-item" variants={cardIn}>
                <p className="pricing-faq-q">{faq.q}</p>
                <p className="pricing-faq-a">{faq.a}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

    </div>
  );
}
