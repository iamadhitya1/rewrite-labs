import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import SEO from '../components/SEO';

const TOOLS_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  'name': 'Rewrite Labs — AI Tools for Engineers',
  'description': 'Six free AI tools that solve the specific problems costing engineers most: wrong contracts, wrong tone, broken focus, unreadable data, and more.',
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
        description="Six AI tools that solve the problems costing engineers most: AI contract reader, email tone fixer, webcam focus tracker, AI study notes, data analyzer. All free to start."
        path="/tools"
        jsonLd={TOOLS_JSON_LD}
      />

      {/* ── PAGE HEADER ── */}
      <section className="page-header-section">
        <div className="section-container">
          <div className="terminal-prefix small">// THE LAB</div>
          <h1 className="page-hero-title">The Tools</h1>
          <p className="page-hero-subtitle">
            Six AI tools for real problems. Free to start — Pro when you need more power.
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
            {PRODUCTS.map((tool) => (
              <motion.div key={tool.id} className="tool-card" variants={cardIn}>

                {/* Problem */}
                <p className="tool-problem">"{tool.problem}"</p>

                {/* Identity */}
                <div className="tool-card-top">
                  <div>
                    <div className="tool-tag">{tool.tag}</div>
                    <div className="tool-name">{tool.name}</div>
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

                {/* CTA */}
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tool-launch"
                >
                  Open Tool <ExternalLink size={13} />
                </a>

              </motion.div>
            ))}
          </motion.div>

          {/* Philosophy strip */}
          <div className="why-free-strip">
            {[
              {
                label: 'Built from Real Problems',
                body: "Every tool started as something the founder personally needed. That's the only filter that matters here.",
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

        </div>
      </motion.section>

    </div>
  );
}
