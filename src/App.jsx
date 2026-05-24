import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Menu, X, ExternalLink, Linkedin, Code, Cpu
} from 'lucide-react';
import './App.css';

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } })
  };

  return (
    <div className="dark-page">
      {/* Navbar */}
      <nav className="dark-header">
        <div className="dark-header-content">
          <div className="dark-logo">Rewrite Labs</div>
          
          <div className="dark-nav">
            <a href="#manifesto" className="dark-nav-link">Manifesto</a>
            <a href="#labs" className="dark-nav-link">The Lab</a>
            <a href="#founder" className="dark-nav-link">Founder</a>
            <a href="#newsletter" className="dark-nav-link">Follow</a>
            <button
              onClick={() => document.getElementById('labs')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              Explore The Lab
              <ExternalLink size={18} />
            </button>
          </div>

          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-menu">
            <a href="#manifesto" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Manifesto</a>
            <a href="#labs" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>The Lab</a>
            <a href="#founder" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Founder</a>
            <a href="#newsletter" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Follow</a>
            <button
              onClick={() => {
                document.getElementById('labs')?.scrollIntoView({ behavior: 'smooth' });
                setMobileMenuOpen(false);
              }}
              className="btn-primary w-full"
            >
              Explore The Lab
              <ExternalLink size={18} />
            </button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <motion.section className="hero-section" initial="hidden" animate="visible" variants={sectionVariants}>
        <div className="hero-centered">
          <div className="hero-eyebrow">// REWRITE LABS</div>
          <h1 className="hero-title">
            Debug your life.<br />Ship real work.
          </h1>
          <p className="hero-subtitle">
            AI tools for engineers and builders who refuse the default path.
          </p>
          <div className="hero-buttons">
            <button
              onClick={() => document.getElementById('labs')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary btn-large"
            >
              Explore The Lab <ExternalLink size={20} />
            </button>
            <a
              href="#founder"
              className="btn-secondary btn-large"
            >
              Who Built This
            </a>
          </div>
          <div className="hero-proof">
            <span><span className="hero-proof-num">3,000+</span> engineers</span>
            <span className="hero-proof-dot">·</span>
            <span><span className="hero-proof-num">6</span> live products</span>
            <span className="hero-proof-dot">·</span>
            <span><span className="hero-proof-num">100%</span> bootstrapped</span>
          </div>
        </div>
      </motion.section>

      {/* Value proposition */}
      <motion.section className="why-section" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
        <div className="section-container">
          <div className="section-header">
            <div className="terminal-prefix small">// WHY REWRITE LABS?</div>
            <h2 className="section-title">Stop living on someone else's source code.</h2>
          </div>
          <div className="why-grid">
            {[
              {
                tag: 'LIVE NOW',
                title: '6 AI Products. Shipped.',
                body: 'Not prototypes. Not demos. Six fully functional tools built for real problems engineers and builders face every day — live, free to try, no waitlist.',
              },
              {
                tag: 'BUILT BY ONE',
                title: 'One Engineer. No Bloat.',
                body: 'One founder, moving fast, writing real code. No committees, no investor decks, no feature creep. Every tool is something the founder actually needed.',
              },
              {
                tag: 'ROOTED IN',
                title: 'A Philosophy, Not a Trend.',
                body: 'Rewrite Labs started with a question: why do smart engineers stay stuck? The tools are the answer. The lab builds what the philosophy demands.',
              },
            ].map((card, i) => (
              <motion.div key={i} className="why-card" variants={cardVariants} custom={i} whileHover={{ borderColor: 'var(--brand-primary)', boxShadow: '0 8px 32px rgba(57,255,20,0.08)' }}>
                <span className="why-tag">{card.tag}</span>
                <h3 className="why-title">{card.title}</h3>
                <p className="why-body">{card.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Labs / Apps Section */}
      <motion.section className="labs-section" id="labs" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
        <div className="section-container">
          <div className="section-header">
            <div className="terminal-prefix small">// TOOLS_DEPLOYED</div>
            <h2 className="section-title">Built at Rewrite Labs</h2>
            <p className="labs-subtitle">Six live products. Real problems solved. Every tool ships from this lab.</p>
          </div>
          <div className="labs-grid">
            {[
              { name: 'Unclause', tag: 'Legal AI', description: 'Upload any contract or legal document. AI strips the jargon and flags the risky clauses before you sign.', url: 'https://unclause-rwl.vercel.app/' },
              { name: 'Lectura.AI', tag: 'Learning AI', description: 'Turn dense PDFs, papers, and documents into structured knowledge you can actually retain and act on.', url: 'https://lectura-rwl.vercel.app/' },
              { name: 'DataPulse', tag: 'Analytics', description: 'Track, visualize, and interpret your data streams. Built for builders who want insight without the bloat.', url: 'https://datapulse-rwl.vercel.app/' },
              { name: 'FocusVision', tag: 'Productivity', description: 'A focus system built for deep work. Kill distractions, set intentions, and ship what actually matters.', url: 'https://focusvision-rwl.vercel.app/' },
              { name: 'Rewrite OS', tag: 'Life OS', description: 'The personal operating system for engineers who want to debug their habits, systems, and career trajectory.', url: 'https://rewriteos-rwl.vercel.app/' },
              { name: 'Tonefix', tag: 'Writing AI', description: 'Fix the tone of any message, email, or post instantly. Say exactly what you mean — without the wrong energy.', url: 'https://tonefix-rwl.vercel.app/' },
            ].map((app, i) => (
              <motion.div key={i} className="lab-card" variants={cardVariants} custom={i} whileHover={{ scale: 1.03, boxShadow: '0 16px 40px rgba(57,255,20,0.12)' }}>
                <div className="lab-card-top">
                  <span className="lab-tag">{app.tag}</span>
                </div>
                <h3 className="lab-name">{app.name}</h3>
                <p className="lab-description">{app.description}</p>
                <a href={app.url} target="_blank" rel="noopener noreferrer" className="lab-link">
                  Launch App <ExternalLink size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>


      {/* Who This Is Built For */}
      <motion.section className="for-section" id="manifesto" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
        <div className="section-container">
          <div className="section-header">
            <div className="terminal-prefix small">// WHO THIS IS BUILT FOR</div>
            <h2 className="section-title">If this sounds like you — you're in the right place.</h2>
          </div>
          <div className="for-grid">
            {[
              { problem: "You sign contracts without reading them — and hope for the best.", tool: "Unclause", url: "https://unclause-rwl.vercel.app/" },
              { problem: "You read a lot but retain almost nothing.", tool: "Lectura.AI", url: "https://lectura-rwl.vercel.app/" },
              { problem: "You have the data. You just can't make sense of it fast.", tool: "DataPulse", url: "https://datapulse-rwl.vercel.app/" },
              { problem: "You have the ideas. You just can't focus long enough to ship them.", tool: "FocusVision", url: "https://focusvision-rwl.vercel.app/" },
              { problem: "Your habits, goals, and systems are scattered everywhere.", tool: "Rewrite OS", url: "https://rewriteos-rwl.vercel.app/" },
              { problem: "You write professionally — but your tone is always slightly off.", tool: "Tonefix", url: "https://tonefix-rwl.vercel.app/" },
            ].map((item, i) => (
              <motion.div key={i} className="for-card" variants={cardVariants} custom={i} whileHover={{ borderColor: 'var(--brand-primary)', boxShadow: '0 8px 32px rgba(57,255,20,0.08)' }}>
                <p className="for-problem">"{item.problem}"</p>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="for-tool">
                  {item.tool} <ExternalLink size={12} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Stats */}
      <motion.section className="stats-section" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
        <div className="section-container">
          <h2 className="section-title">Real Progress, Real Numbers</h2>
          <div className="stats-grid">
            {[
              { num: "3,000+", label: "Engineers in the Network" },
              { num: "6", label: "Live AI Products Shipped" },
              { num: "100%", label: "Bootstrapped & Independent" },
              { num: "2026", label: "Building in Public" }
            ].map((stat, i) => (
              <motion.div key={i} className="stat-card" variants={cardVariants} custom={i} whileHover={{ scale: 1.08 }}>
                <div className="stat-number">{stat.num}</div>
                <p className="stat-label">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Recognition */}
      <motion.section className="recognition-section" id="authority" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
        <div className="section-container">
          <div className="section-header">
            <div className="terminal-prefix small">// PRESS & RECOGNITION</div>
            <h2 className="section-title">Featured In</h2>
          </div>
          <div className="recognition-grid">
            {[
              {
                source: 'BeerBiceps SkillHouse',
                quote: 'M Adhitya simplifies complex AI topics and shares their human impact with a wide audience.',
                date: 'September 2025',
                url: 'https://www.beerbicepsskillhouse.in/post/creators-who-explain-ai-in-easy-language',
              },
            ].map((item, i) => (
              <motion.div key={i} className="recognition-card" variants={cardVariants} custom={i} whileHover={{ scale: 1.02 }}>
                <p className="recognition-source">{item.source}</p>
                <blockquote className="recognition-quote">"{item.quote}"</blockquote>
                <div className="recognition-meta">
                  <span className="recognition-date">{item.date}</span>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="recognition-link">
                    Read the feature <ExternalLink size={13} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>


      {/* Book — Origin Story */}
      <motion.section className="book-callout" id="manual" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
        <div className="book-callout-inner">
          <img
            src="https://customer-assets.emergentagent.com/job_254b1444-d0b6-48a8-b887-8c886b299ed3/artifacts/y7djocrd_cover_book.png"
            alt="The Rewrite — by M. Adhitya"
            className="book-callout-img"
          />
          <div className="book-callout-text">
            <p className="terminal-prefix small">// WHERE IT STARTED</p>
            <h3 className="book-callout-title">The Rewrite — v1.0</h3>
            <p className="book-callout-desc">The 70-page manual that launched the lab. 12 real stories of engineers who refused the default path. If the tools are the product, this book is the philosophy behind them.</p>
            <button onClick={() => window.open('https://topmate.io/m_adhitya/1868094', '_blank')} className="btn-secondary">
              Read the Origin Story <ExternalLink size={16} />
            </button>
          </div>
        </div>
      </motion.section>

      {/* Founder Section */}
      <motion.section className="founder-section" id="founder" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
        <div className="founder-container">

          <div className="founder-content">
            <div className="terminal-prefix small">// THE FOUNDER</div>
            <h2 className="section-title">M. Adhitya</h2>

            <div className="founder-tags">
              {['CS Engineer', 'AI Researcher', 'Published Author', 'Solo Founder'].map((tag) => (
                <span key={tag} className="founder-tag">{tag}</span>
              ))}
            </div>

            <p className="founder-bio">
              I build AI tools that solve problems I've lived — not tools built for a pitch deck. Specializing in Autonomous Systems and Generative AI, I shipped 6 live products solo, wrote a book that reached 3,000+ engineers, and built this lab from scratch with no funding and no team.
            </p>
            <p className="founder-sub-bio">
              Every tool at Rewrite Labs exists because I hit the problem first — a contract I didn't read, a PDF I couldn't process, a focus system that didn't exist. That's the only filter I use.
            </p>

            <div className="founder-stats">
              <div className="founder-stat">
                <span className="founder-stat-num">6</span>
                <span className="founder-stat-label">Products Shipped</span>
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

            <a
              href="https://www.linkedin.com/in/loveadhitya/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary founder-linkedin"
            >
              <Linkedin size={16} /> Connect on LinkedIn
            </a>
          </div>

          <div className="founder-image-wrapper">
            <div className="founder-card">
              <img src="/founder.png" alt="M. Adhitya" className="founder-img" />
              <div className="corner-tl"></div>
              <div className="corner-br"></div>
            </div>
          </div>

        </div>
      </motion.section>

      {/* Follow the Build */}
      <motion.section className="newsletter-section" id="newsletter" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
        <div className="newsletter-container">
          <div className="terminal-prefix small">// FOLLOW THE BUILD</div>
          <h2 className="newsletter-title">New tools ship from this lab.</h2>
          <p className="newsletter-description">
            No launch announcements. No waitlists. Just real products dropping when they're ready — follow on LinkedIn to be the first to know.
          </p>
          <a
            href="https://www.linkedin.com/in/loveadhitya/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary btn-large"
          >
            <Linkedin size={20} /> Follow on LinkedIn
          </a>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="dark-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-logo">Rewrite Labs</p>
            <p className="footer-tagline">Debug your life. Ship real work.</p>
            <a href="https://www.linkedin.com/in/loveadhitya/" target="_blank" rel="noopener noreferrer" className="footer-link footer-social">
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>
          <div className="footer-col">
            <p className="footer-col-title">The Lab</p>
            <a href="https://unclause-rwl.vercel.app/" target="_blank" rel="noopener noreferrer" className="footer-link">Unclause</a>
            <a href="https://lectura-rwl.vercel.app/" target="_blank" rel="noopener noreferrer" className="footer-link">Lectura.AI</a>
            <a href="https://datapulse-rwl.vercel.app/" target="_blank" rel="noopener noreferrer" className="footer-link">DataPulse</a>
            <a href="https://focusvision-rwl.vercel.app/" target="_blank" rel="noopener noreferrer" className="footer-link">FocusVision</a>
            <a href="https://rewriteos-rwl.vercel.app/" target="_blank" rel="noopener noreferrer" className="footer-link">Rewrite OS</a>
            <a href="https://tonefix-rwl.vercel.app/" target="_blank" rel="noopener noreferrer" className="footer-link">Tonefix</a>
          </div>
          <div className="footer-col">
            <p className="footer-col-title">Company</p>
            <a href="#manifesto" className="footer-link">Manifesto</a>
            <a href="#founder" className="footer-link">Founder</a>
            <a href="#manual" className="footer-link">The Book</a>
            <a href="https://www.linkedin.com/newsletters/7409533765632421888/" target="_blank" rel="noopener noreferrer" className="footer-link">Newsletter</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-text">© 2026 Rewrite Labs. All Systems Nominal.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;