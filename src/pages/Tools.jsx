import { motion } from 'framer-motion';
import { ExternalLink, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { BLOG_POSTS } from '../data/blog';
import SEO from '../components/SEO';

// Map each tool name to its most relevant blog post slug
function getGuideForTool(toolName) {
  return BLOG_POSTS.find(
    (p) => p.tool === toolName && p.tool !== 'Rewrite Labs'
  ) || null;
}

const TOOLS_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  'name': 'Rewrite Labs — AI Tools for Engineers',
  'description': 'Eight free AI tools that solve the specific problems costing engineers most: wrong contracts, wrong tone, broken focus, unreadable data, and more.',
  'url': 'https://rewritelabs.vercel.app/tools',
  'itemListElement': [
    {
      '@type': 'ListItem', 'position': 1,
      'item': {
        '@type': 'SoftwareApplication',
        'name': 'Unclause',
        'description': 'AI legal document reader — understand contracts, NDAs and agreements in plain English. Flags risky clauses before you sign.',
        'url': 'https://unclause-rwl.vercel.app/',
        'applicationCategory': 'BusinessApplication',
        'operatingSystem': 'Web Browser',
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'INR', 'description': 'Free tier available. Pro from ₹199/month.' },
      },
    },
    {
      '@type': 'ListItem', 'position': 2,
      'item': {
        '@type': 'SoftwareApplication',
        'name': 'ToneFix',
        'description': 'AI tone checker for emails, Slack, and WhatsApp. Detects passive-aggressive, rude, or unclear tone and rewrites the message for you.',
        'url': 'https://tonefix-rwl.vercel.app/',
        'applicationCategory': 'ProductivityApplication',
        'operatingSystem': 'Web Browser',
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'INR', 'description': 'Free tier available. Pro from ₹199/month.' },
      },
    },
    {
      '@type': 'ListItem', 'position': 3,
      'item': {
        '@type': 'SoftwareApplication',
        'name': 'FocusVision',
        'description': 'AI focus tracker using your webcam. Detects phone, food, TV and visitors in real time. Tracks session goals and focus score.',
        'url': 'https://focusvision-rwl.vercel.app/',
        'applicationCategory': 'ProductivityApplication',
        'operatingSystem': 'Web Browser',
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'INR', 'description': 'Free tier available. Pro from ₹199/month.' },
      },
    },
    {
      '@type': 'ListItem', 'position': 4,
      'item': {
        '@type': 'SoftwareApplication',
        'name': 'Lectura.AI',
        'description': 'AI study tool — real-time lecture transcription, document summarizer, flashcard and quiz generator. Your academic second brain.',
        'url': 'https://lectura-rwl.vercel.app/',
        'applicationCategory': 'EducationalApplication',
        'operatingSystem': 'Web Browser',
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'INR', 'description': 'Free tier available. Pro from ₹199/month.' },
      },
    },
    {
      '@type': 'ListItem', 'position': 5,
      'item': {
        '@type': 'SoftwareApplication',
        'name': 'DataPulse',
        'description': 'AI data analysis tool. Upload CSV or Excel and get instant charts, key metrics, and plain-English insights in seconds.',
        'url': 'https://datapulse-rwl.vercel.app/',
        'applicationCategory': 'BusinessApplication',
        'operatingSystem': 'Web Browser',
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'INR', 'description': 'Free tier available. Pro from ₹199/month.' },
      },
    },
    {
      '@type': 'ListItem', 'position': 6,
      'item': {
        '@type': 'SoftwareApplication',
        'name': 'Rewrite OS',
        'description': 'Personal operating system for engineers — structured frameworks for goals, habits, and career trajectory. Completely free.',
        'url': 'https://rewriteos-rwl.vercel.app/',
        'applicationCategory': 'ProductivityApplication',
        'operatingSystem': 'Web Browser',
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'INR' },
      },
    },
    {
      '@type': 'ListItem', 'position': 7,
      'item': {
        '@type': 'SoftwareApplication',
        'name': 'Sage',
        'description': 'AI nutrition coach — log meals in plain English, track macros, water, and streaks. AI-generated meal plans with recipes.',
        'url': 'https://joinsage.vercel.app/',
        'applicationCategory': 'HealthApplication',
        'operatingSystem': 'Web Browser',
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'INR', 'description': 'Free tier available. Pro from ₹399/month.' },
      },
    },
    {
      '@type': 'ListItem', 'position': 8,
      'item': {
        '@type': 'SoftwareApplication',
        'name': 'Nura',
        'description': 'AI companion with persistent memory — choose your relationship type: friend, mentor, therapist, study buddy, sibling, or partner.',
        'url': 'https://meetnura.vercel.app/',
        'applicationCategory': 'SocialNetworkingApplication',
        'operatingSystem': 'Web Browser',
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'INR', 'description': 'Free tier available. Pro from ₹399/month.' },
      },
    },
  ],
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
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Tools() {
  return (
    <div className="dark-page">

      <SEO
        title="AI Tools for Engineers — Contract Reader, Tone Fixer, Focus Tracker & More"
        description="Eight AI tools that solve the problems costing engineers most: AI contract reader, tone fixer, focus tracker, study notes, data analyzer, nutrition coach, AI companion. All free to start."
        path="/tools"
        jsonLd={TOOLS_JSON_LD}
      />

      {/* ── PAGE HEADER ── */}
      <section className="page-header-section">
        <div className="section-container">
          <div className="terminal-prefix small">// THE LAB</div>
          <h1 className="page-hero-title">The Tools</h1>
          <p className="page-hero-subtitle">
            Eight AI tools for real problems. Free to start — Pro when you need more power.
          </p>
        </div>
      </section>

      {/* ── TOOLS GRID ── */}
      <motion.section
        className="labs-section"
        style={{ paddingTop: '80px', borderTop: 'none' }}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <div className="section-container">
          <motion.div className="tools-grid" variants={stagger}>
            {PRODUCTS.map((tool) => {
              const guide = getGuideForTool(tool.name);
              return (
                <motion.div key={tool.id} className="tool-card" variants={cardIn}>

                  {/* Problem */}
                  <p className="tool-problem">"{tool.problem}"</p>

                  {/* Identity */}
                  <div className="tool-card-top">
                    <div className="tool-name-row">
                      {tool.icon && <img src={tool.icon} alt="" className="tool-icon" />}
                      <div>
                        <div className="tool-tag">{tool.tag}</div>
                        <div className="tool-name">{tool.name}</div>
                      </div>
                    </div>
                    {tool.tier === 'freemium'
                      ? <span className="tool-pro-pill">FREE + PRO {tool.proPrice}</span>
                      : <span className="tool-free-pill">FREE ✦</span>
                    }
                  </div>

                  {/* Features */}
                  <ul className="tool-features">
                    {tool.features.map((f, j) => (
                      <li key={j} className="tool-feature-item">{f}</li>
                    ))}
                  </ul>

                  {/* CTAs */}
                  <div className="tool-cta-row">
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tool-launch"
                    >
                      Open Tool <ExternalLink size={13} />
                    </a>
                    {guide && (
                      <Link
                        to={`/blog/${guide.slug}`}
                        className="tool-guide-link"
                      >
                        <BookOpen size={13} /> Read the guide
                      </Link>
                    )}
                  </div>

                </motion.div>
              );
            })}
          </motion.div>

          {/* Philosophy strip */}
          <div className="why-free-strip">
            {[
              {
                label: 'Built from Real Problems',
                body: "Every tool started as something I personally needed. That's the only filter that matters here.",
              },
              {
                label: 'Free to Start',
                body: "Every tool has a free tier — no credit card, no commitment. Try it, see if it earns a place in your workflow.",
              },
              {
                label: 'Pro When You Need It',
                body: "For builders who go deep, Pro plans unlock more power at fair prices. Pay only when the tool genuinely earns its keep.",
              },
            ].map((item, i) => (
              <div key={i} className="why-free-item">
                <span className="why-free-label">{item.label}</span>
                <p className="why-free-body">{item.body}</p>
              </div>
            ))}
          </div>

          {/* Discover strip */}
          <div style={{
            marginTop: '64px',
            padding: '32px 40px',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
            flexWrap: 'wrap',
            background: 'rgba(255,255,255,0.02)',
          }}>
            <div>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginBottom: '4px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Beyond Rewrite Labs</p>
              <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.85)', fontWeight: 500 }}>Looking for tools we didn't build?</p>
            </div>
            <Link
              to="/discover"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 22px',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 500,
                color: 'rgba(255,255,255,0.85)',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = 'rgba(255,255,255,0.85)'; }}
            >
              Browse the AI Ecosystem →
            </Link>
          </div>

        </div>
      </motion.section>

    </div>
  );
}
