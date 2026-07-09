import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, ArrowRight, Flame } from 'lucide-react';
import { useUser, SignInButton } from '@clerk/clerk-react';
import SEO from '../components/SEO';

const PRICING_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  url: 'https://rewritelabs.vercel.app/pricing',
  name: 'Pricing — Rewrite Labs',
  description: 'One Pro plan covers all 8 Rewrite Labs tools. ₹599/month or ₹3,999/year.',
};

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const cardIn  = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45 } } };

const BILLING = {
  monthly: { price: '₹599',   period: '/month', planEnvKey: 'VITE_RAZORPAY_PRO_MONTHLY_PLAN_ID' },
  yearly:  { price: '₹3,999', period: '/year',  planEnvKey: 'VITE_RAZORPAY_PRO_YEARLY_PLAN_ID',
             perMonth: '₹333/month', saving: '2 months free — save ₹3,189' },
};

const FEATURES = [
  'All 8 tools, one login — your entire productivity stack in one place',
  'Unclause: never sign a risky contract without knowing exactly what you\'re agreeing to',
  'ToneFix: send messages that land right, every single time — no more second-guessing',
  'FocusVision: stop losing hours to distraction — unlimited sessions + Ghost Mode',
  'Lectura.AI: actually retain what you study — unlimited analyses + audio upload',
  'DataPulse: turn any spreadsheet into a decision in seconds — unlimited rows + AI insights',
  'Sage: know exactly what you\'re eating and what to eat next — full insights + 7-day meal plan',
  'Nura: always have someone to talk to — all 6 roles + unlimited messages',
  'Rewrite OS: your personal operating system for goals and habits — always free',
];

const TOOL_LIMITS = [
  { tool: 'Unclause',    free: '2 clauses, 2 Q&As',  pro: 'All clauses + unlimited Q&A' },
  { tool: 'ToneFix',    free: '1,000 characters',     pro: '8,000 characters'            },
  { tool: 'FocusVision',free: '25 min/day',           pro: 'Unlimited + Ghost Mode'      },
  { tool: 'Lectura.AI', free: 'Limited analyses',     pro: 'Unlimited + audio upload'    },
  { tool: 'DataPulse',  free: '1,000 rows',           pro: 'Unlimited rows + AI insights'},
  { tool: 'Rewrite OS', free: 'Always free',          pro: 'Always free'                 },
  { tool: 'Sage',       free: 'Unlimited logging',    pro: 'Full insights + meal plan'   },
  { tool: 'Nura',       free: 'Friend role only',     pro: 'All 6 roles + unlimited msgs'},
];

const FAQS = [
  { q: 'Does this cover all 8 tools?',    a: 'Yes. One Pro subscription unlocks every Rewrite Labs tool — Unclause, ToneFix, FocusVision, Lectura.AI, DataPulse, Sage, Nura, and Rewrite OS.' },
  { q: 'Can I still buy individual apps?', a: 'Yes. Each tool still has its own Pro plan if you only want one tool. The bundle is for people who use multiple tools and want a better deal.' },
  { q: 'Is there a free tier?',           a: 'Every tool has a permanent free tier — not a trial, not watermarked. Use any tool free forever.' },
  { q: 'Can I cancel anytime?',           a: 'Yes. No contracts, no lock-in. Cancel from your account whenever you want.' },
  { q: 'Refund policy?',                  a: '7-day money-back guarantee, no questions asked. Email rewritelabshq@gmail.com.' },
  { q: 'What payment methods?',           a: 'UPI, debit/credit cards, net banking via Razorpay. All Indian payment methods supported.' },
];

function loadRazorpayScript() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = resolve;
    script.onerror = () => reject(new Error('Failed to load Razorpay checkout script'));
    document.body.appendChild(script);
  });
}

async function openRazorpayCheckout({ planId, userId, userEmail, billing }) {
  await loadRazorpayScript();
  const res = await fetch('/api/create-subscription', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ planId, clerkUserId: userId }),
  });
  const { subscriptionId, error } = await res.json();
  if (error || !subscriptionId) { alert('Something went wrong. Please try again or contact rewritelabshq@gmail.com.'); return; }

  const options = {
    key:             import.meta.env.VITE_RAZORPAY_KEY_ID,
    subscription_id: subscriptionId,
    name:            'Rewrite Labs',
    description:     `Pro ${billing === 'yearly' ? 'Yearly' : 'Monthly'}`,
    image:           'https://rewritelabs.vercel.app/favicon.png',
    prefill:         { email: userEmail },
    theme:           { color: '#a855f7' },
    handler:         () => { window.location.href = '/pricing?success=true'; },
  };
  new window.Razorpay(options).open();
}

function UpgradeButton({ billing, user }) {
  const [loading, setLoading] = useState(false);
  const tierData = BILLING[billing];
  const planId   = import.meta.env[tierData.planEnvKey];

  if (!user) {
    return (
      <SignInButton mode="modal" redirectUrl="/pricing">
        <button className="pricing-cta-btn pricing-cta-btn--highlight">
          Unlock All 8 Tools — {tierData.price}{tierData.period} <ArrowRight size={15} />
        </button>
      </SignInButton>
    );
  }

  return (
    <button
      className="pricing-cta-btn pricing-cta-btn--highlight"
      disabled={loading}
      onClick={async () => {
        setLoading(true);
        await openRazorpayCheckout({
          planId,
          userId: user.id,
          userEmail: user.primaryEmailAddress?.emailAddress ?? '',
          billing,
        });
        setLoading(false);
      }}
    >
      {loading ? 'Loading…' : <>Unlock All 8 Tools — {tierData.price}{tierData.period} <ArrowRight size={15} /></>}
    </button>
  );
}

// Isolated so useUser()/SignInButton (Clerk) is never called outside a ClerkProvider
function UpgradeButtonGate({ billing }) {
  const { user } = useUser();
  return <UpgradeButton billing={billing} user={user} />;
}

// Static fallback for react-snap prerendering — same visible text, no Clerk dependency
function UpgradeButtonStatic({ billing }) {
  const tierData = BILLING[billing];
  return (
    <button className="pricing-cta-btn pricing-cta-btn--highlight">
      Unlock All 8 Tools — {tierData.price}{tierData.period} <ArrowRight size={15} />
    </button>
  );
}

// During react-snap prerender navigator.webdriver = true — skip Clerk widgets
const isPrerender = typeof navigator !== 'undefined' && navigator.webdriver;

export default function Pricing() {
  const [billing, setBilling] = useState('yearly');
  const tierData = BILLING[billing];
  const didJustPay = new URLSearchParams(window.location.search).get('success') === 'true';

  return (
    <div className="dark-page">
      <SEO
        title="Pricing — Rewrite Labs Pro"
        description="One Pro plan covers all 8 Rewrite Labs tools. ₹333/month billed yearly."
        path="/pricing"
        jsonLd={PRICING_JSON_LD}
      />

      {/* ── SUCCESS BANNER ── */}
      {didJustPay && (
        <div className="pricing-success-banner">
          🎉 You're now Pro. All 8 tools are unlocked — go build something.
        </div>
      )}

      {/* ── URGENCY BANNER ── */}
      <div className="pricing-banner">
        <Flame size={13} />
        Founding member pricing — rate locks in forever when you subscribe.
        Buying each tool separately costs <s>₹1,793/month</s>. Pro is ₹{billing === 'yearly' ? '333' : '599'}/month.
      </div>

      {/* ── HERO ── */}
      <motion.section className="pricing-hero" initial="hidden" animate="visible" variants={fadeUp}>
        <div className="section-container">
          <div className="pricing-hero-inner">
            <div className="terminal-prefix small">// PRICING</div>
            <h1 className="page-hero-title">One plan. Every tool.</h1>
            <p className="page-hero-subtitle">
              Stop paying per app. Pro unlocks all 8 Rewrite Labs tools under one subscription.
            </p>

            <div className="pricing-toggle">
              <button
                className={`pricing-toggle-btn ${billing === 'monthly' ? 'pricing-toggle-btn--active' : ''}`}
                onClick={() => setBilling('monthly')}
              >
                Monthly
              </button>
              <button
                className={`pricing-toggle-btn ${billing === 'yearly' ? 'pricing-toggle-btn--active' : ''}`}
                onClick={() => setBilling('yearly')}
              >
                Yearly <span className="pricing-toggle-badge">2 months free</span>
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── PLAN CARD ── */}
      <motion.section
        className="pricing-plans-section"
        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
      >
        <div className="section-container">
          <div className="pricing-single-card">
            <div className="pricing-plan-badge">Rewrite Labs Pro</div>

            <div className="pricing-plan-header">
              <Zap size={22} className="pricing-plan-icon" />
              <div className="pricing-plan-price">
                {tierData.price}<span className="pricing-plan-period">{tierData.period}</span>
              </div>
              {billing === 'yearly' && (
                <>
                  <div className="pricing-plan-permonth">{tierData.perMonth} billed annually</div>
                  <div className="pricing-plan-saving">{tierData.saving}</div>
                </>
              )}
              <p className="pricing-plan-tagline">Every tool. Full access. One price.</p>
            </div>

            <ul className="pricing-plan-features">
              {FEATURES.map((f, i) => (
                <li key={i} className="pricing-plan-feature">
                  <Check size={13} className="pricing-check pricing-check--pro" />{f}
                </li>
              ))}
            </ul>

            <div className="pricing-guarantee">
              <span className="pricing-guarantee-icon">🛡️</span>
              <div>
                <p className="pricing-guarantee-title">7-Day Money-Back Guarantee</p>
                <p className="pricing-guarantee-sub">Not happy for any reason? Email us within 7 days for a full refund. No questions asked.</p>
              </div>
            </div>

            {isPrerender ? <UpgradeButtonStatic billing={billing} /> : <UpgradeButtonGate billing={billing} />}
          </div>

          {/* Who this is for */}
          <div className="pricing-for-section pricing-for-section--single">
            <div className="pricing-for-col pricing-for-col--yes">
              <p className="pricing-for-heading">✓ This is for you if…</p>
              <ul className="pricing-for-list">
                <li>You want full access to every tool without thinking about limits</li>
                <li>You're a student, engineer, or builder dealing with contracts, data, focus, or communication</li>
                <li>You want one subscription that covers your entire productivity stack</li>
                <li>You want to lock in founding member pricing before we add more tools</li>
              </ul>
            </div>
          </div>

          {/* Tool-by-tool breakdown */}
          <div className="pricing-breakdown">
            <div className="pricing-breakdown-title">What you'd pay buying individually</div>
            <div className="pricing-breakdown-rows">
              {[
                { name: 'Unclause Pro',     price: '₹199/mo' },
                { name: 'ToneFix Pro',      price: '₹199/mo' },
                { name: 'FocusVision Pro',  price: '₹199/mo' },
                { name: 'Lectura.AI Pro',   price: '₹199/mo' },
                { name: 'DataPulse Pro',    price: '₹199/mo' },
                { name: 'Sage Pro',         price: '₹399/mo' },
                { name: 'Nura Pro',         price: '₹399/mo' },
              ].map(({ name, price }) => (
                <div key={name} className="pricing-breakdown-row">
                  <span className="pricing-breakdown-name">{name}</span>
                  <span className="pricing-breakdown-price">{price}</span>
                </div>
              ))}
              <div className="pricing-breakdown-total">
                <span>Total if bought separately</span>
                <span className="pricing-breakdown-total-price">₹1,793/mo</span>
              </div>
              <div className="pricing-breakdown-deal">
                <span>Rewrite Labs Pro</span>
                <span className="pricing-breakdown-deal-price">
                  {billing === 'yearly' ? '₹333/mo' : '₹599/mo'}
                  <em>{billing === 'yearly' ? ' — 81% off' : ' — 67% off'}</em>
                </span>
              </div>
            </div>
          </div>

          {/* Individual pricing option */}
          <div className="pricing-individual">
            <p className="pricing-individual-title">Only need one tool? Pay per tool instead.</p>
            <p className="pricing-individual-sub">Every app has its own Pro plan. You only pay for what you use.</p>
            <div className="pricing-individual-grid">
              {[
                { name: 'Unclause',    price: '₹199/mo', url: 'https://unclause-rwl.vercel.app/' },
                { name: 'ToneFix',     price: '₹199/mo', url: 'https://tonefix-rwl.vercel.app/' },
                { name: 'FocusVision', price: '₹199/mo', url: 'https://focusvision-rwl.vercel.app/' },
                { name: 'Lectura.AI',  price: '₹199/mo', url: 'https://lectura-rwl.vercel.app/' },
                { name: 'DataPulse',   price: '₹199/mo', url: 'https://datapulse-rwl.vercel.app/' },
                { name: 'Sage',        price: '₹399/mo', url: 'https://joinsage.vercel.app/' },
                { name: 'Nura',        price: '₹399/mo', url: 'https://meetnura.vercel.app/' },
                { name: 'Rewrite OS',  price: 'Free',     url: 'https://rewriteos-rwl.vercel.app/' },
              ].map(({ name, price, url }) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="pricing-individual-item">
                  <span className="pricing-individual-name">{name}</span>
                  <span className="pricing-individual-price">{price}</span>
                </a>
              ))}
            </div>
          </div>

          <p className="pricing-free-note">
            Not ready? Every tool has a <strong>permanent free tier</strong> — no credit card required.
          </p>
        </div>
      </motion.section>

      {/* ── COMPARISON TABLE ── */}
      <motion.section
        className="pricing-compare-section"
        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
      >
        <div className="section-container">
          <div className="pricing-faq-header">
            <div className="terminal-prefix small">// WHAT YOU GET</div>
            <h2 className="section-title">Every tool, every limit.</h2>
          </div>
          <div className="pricing-compare-table pricing-compare-table--two-col">
            <div className="pricing-compare-row pricing-compare-row--header">
              <span>Tool</span><span>Free</span><span>Pro</span>
            </div>
            {TOOL_LIMITS.map((row) => (
              <div key={row.tool} className="pricing-compare-row pricing-compare-row--two-col">
                <span className="pricing-compare-tool">{row.tool}</span>
                <span className="pricing-compare-cell">{row.free}</span>
                <span className="pricing-compare-cell pricing-compare-cell--pro">{row.pro}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── FAQ ── */}
      <motion.section
        className="pricing-faq-section"
        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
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
