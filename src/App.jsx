import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Menu, X, AlertTriangle, BatteryLow, ShieldAlert, ExternalLink, Linkedin, Code, Cpu,
  Heart, Flame, Users, Search, Rocket, Smartphone, UserMinus, DollarSign, RotateCcw, Activity 
} from 'lucide-react';
import './App.css';

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const bugs = [
    { icon: ShieldAlert, title: 'Perfectionism', description: 'The fear that stops deployment.' },
    { icon: Smartphone, title: 'Anxiety and Validation Addiction', description: 'Constantly seeking external applause while ignoring inner peace.' },
    { icon: Rocket, title: 'Lack of Execution', description: 'Dreams that never ship because ideas stay in the mind.' },
    { icon: UserMinus, title: 'Inability to Say No', description: 'Kindness without boundaries leads to self-neglect.' },
    { icon: Search, title: 'Lack of Purpose', description: 'Following paths without questioning the destination.' },
    { icon: Heart, title: 'Emotional Suppression', description: 'Fighting the world but ignoring internal battles.' },
    { icon: Flame, title: 'Ego Overload', description: 'Losing everything to redefine success from scratch.' },
    { icon: Users, title: 'Societal Pressure and Low Self-Worth', description: 'Living scripts written by others instead of your own.' },
    { icon: DollarSign, title: 'Hesitancy in Self-Advocacy', description: 'Closed mouths don’t get fed—missing opportunities due to fear.' },
    { icon: RotateCcw, title: 'Attachment to Creations', description: 'Holding on too tight prevents rebirth and new starts.' },
    { icon: Activity, title: 'Anxiety Relapse', description: 'The myth that wisdom means permanent peace without struggle.' },
    { icon: Cpu, title: 'Duality and Self-Non-Acceptance', description: 'Cracking the code of inner chaos by embracing contradictions.' }
  ];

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
            <a href="#manual" className="dark-nav-link">The Manual</a>
            <a href="#founder" className="dark-nav-link">Founder</a>
            <a href="#newsletter" className="dark-nav-link">Newsletter</a>
            <button 
              onClick={() => window.open('https://topmate.io/m_adhitya/1868094', '_blank')}
              className="btn-primary"
            >
              Get The Rewrite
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
            <a href="#manual" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>The Manual</a>
            <a href="#founder" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Founder</a>
            <a href="#newsletter" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Newsletter</a>
            <button 
              onClick={() => {
                window.open('https://topmate.io/m_adhitya/1868094', '_blank');
                setMobileMenuOpen(false);
              }}
              className="btn-primary w-full"
            >
              Get The Rewrite
              <ExternalLink size={18} />
            </button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <motion.section className="hero-section" initial="hidden" animate="visible" variants={sectionVariants}>
        <div className="hero-content">
          <div className="terminal-prefix">&gt;_</div>
          <h1 className="hero-title">Rewrite Labs Headquarters</h1>
          <p className="hero-subtitle">
            The factory model of education and careers is broken. We debug the source code of high-leverage lives — for engineers, builders, dropouts, and anyone ready to escape the script. 
            <span className="text-accent"> Stop consuming. Start shipping real work and real growth.</span>
          </p>
          <div className="hero-buttons">
            <button onClick={() => window.open('https://topmate.io/m_adhitya/1868094', '_blank')} className="btn-primary btn-large">
              Download the Manual (v1.0) <ExternalLink size={20} />
            </button>
            <button onClick={() => document.getElementById('manifesto')?.scrollIntoView({ behavior: 'smooth' })} className="btn-secondary btn-large">
              Read the Manifesto
            </button>
            <button onClick={() => window.open('https://therewriteos.netlify.app/', '_blank')} className="btn-primary btn-large">
              The Rewrite Operating System(OS) <ExternalLink size={20} />
            </button>
          </div>
        </div>
      </motion.section>

      {/* Value proposition */}
      <section className="value-proposition">
        <div className="section-wrapper">
          <p className="terminal-prefix small">// WHY REWRITE LABS?</p>
          <h2 className="section-title apple-gradient">Stop living on <br/> someone else's source code.</h2>
          
          <div className="bento-grid">
            <div className="bento-card feature-highlight">
              <div className="card-header">
                <span className="badge">UPGRADE</span>
                <h3>The Manual for Life 2.0</h3>
              </div>
              <p>Gain access to 12 analytical case studies of builders who debugged their identity. This isn't inspiration—it’s documentation for your own rewrite.</p>
            </div>

            <div className="bento-card">
              <div className="card-header">
                <span className="badge-outline">LOGIC</span>
                <h3>Systems &gt; Motivation</h3>
              </div>
              <p>Motivation is a temporary spark; systems are permanent. We provide the frameworks to ensure your "intentions meet your execution" every single day.</p>
            </div>

            <div className="bento-card risk-warning">
              <div className="card-header">
                <span className="badge-risk">WARNING</span>
                <h3>The Cost of Inaction</h3>
              </div>
              <p>Stay on the default path, and you risk a life that "looks like success" but feels like "eating you alive". Don't let your blueprints remain unbuilt.</p>
            </div>
          </div>

          <div className="value-footer">
            <p className="subtle-text">Awareness is the only oxygen. Spend your attention wisely.</p>
          </div>
        </div>
      </section>

      {/* The Script vs The Rewrite*/}
      <section className="comparison-section" id="comparison">
  <div className="section-wrapper">
    <p className="terminal-prefix small">// LIFE_DIFFERENTIAL</p>
    <h2 className="section-title apple-gradient">The Script vs. The Rewrite</h2>
    
    <div className="comparison-grid">
      {/* Header Row */}
      <div className="comparison-header">THE SCRIPT (Default)</div>
      <div className="comparison-header accent">THE REWRITE (Optimized)</div>

      {/* Row 1: Productivity */}
      <div className="comparison-cell">
        <span>"Busy" just to feel important, but never moving the needle.</span>
      </div>
      <div className="comparison-cell accent">
        <span>Stop consuming and start shipping real work that matters.</span>
      </div>

      {/* Row 2: Boundaries */}
      <div className="comparison-cell">
        <span>The People-Pleaser: Saying "Yes" until you've neglected yourself.</span>
      </div>
      <div className="comparison-cell accent">
        <span>The Boundary Builder: Realizing a "No" to others is a "Yes" to your peace.</span>
      </div>

      {/* Row 3: Career/Path */}
      <div className="comparison-cell">
        <span>The Gold Medalist: Following the safe, linear path others wrote for you.</span>
      </div>
      <div className="comparison-cell accent">
        <span>The Architect: Building a life that matches your actual capacity.</span>
      </div>

      {/* Row 4: Perfectionism */}
      <div className="comparison-cell">
        <span>Waiting to "feel ready" while your dreams stay in draft mode.</span>
      </div>
      <div className="comparison-cell accent">
        <span>Starting messy because "Done" is always better than "Perfect".</span>
      </div>
    </div>
    
    <p className="subtle-text mt-12">The script is a sentence. The rewrite is a choice.</p>
  </div>
</section>

      {/* Bugs */}
      <motion.section className="errors-section" id="manifesto" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
        <div className="section-container">
          <div className="section-header">
            <div className="terminal-prefix small">&gt;_</div>
            <h2 className="section-title">The Bugs Holding You Back</h2>
          </div>
          <div className="bugs-grid">
            {bugs.map((bug, index) => (
              <motion.div 
                key={index} 
                className="bug-card"
                variants={cardVariants}
                custom={index}
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
              >
                <div className="bug-icon-wrapper">
                  <bug.icon size={32} className="bug-icon" />
                </div>
                <h3 className="bug-title">{bug.title}</h3>
                <p className="bug-description">{bug.description}</p>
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
              { num: "12", label: "Transformation Stories Documented" },
              { num: "70", label: "Pages of Dense, Actionable Insight" },
              { num: "2026", label: "Building the Future of Engineering Careers" }
            ].map((stat, i) => (
              <motion.div key={i} className="stat-card" variants={cardVariants} custom={i} whileHover={{ scale: 1.08 }}>
                <div className="stat-number">{stat.num}</div>
                <p className="stat-label">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section className="testimonials-section" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
        <div className="section-container">
          <div className="section-header">
            <div className="terminal-prefix small">&gt;_</div>
            <h2 className="section-title">Patched & Deployed</h2>
            <p className="section-subtitle">Real people who faced the same bugs — and shipped better versions of their lives.</p>
          </div>
          <div className="testimonials-grid">
            {[
              { text: "Tutorial hell had me paralyzed for years. The manual's frameworks finally got me building and deploying real work — no more endless watching.", author: "Self-taught Full-Stack Developer" },
              { text: "Burnout was destroying my momentum. Learning to debug my own processes like code brought back energy and consistent shipping.", author: "Mid-level Software Engineer" },
              { text: "As someone without a traditional degree, the protocols helped me build structure and ship meaningful projects on my own terms.", author: "Self-directed Builder & Dropout" },
              { text: "Perfectionism kept everything in draft mode forever. The actionable steps taught me to launch imperfectly — and the results followed.", author: "Indie Maker & Designer" }
            ].map((t, i) => (
              <motion.div key={i} className="testimonial-card" variants={cardVariants} custom={i} whileHover={{ scale: 1.05 }}>
                <div className="quote-icon">“</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">— {t.author}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Book Section */}
      <motion.section className="book-section" id="manual" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
        <div className="book-container">
          <div className="book-content">
            <div className="terminal-prefix small">&gt;_</div>
            <h2 className="book-title">The Solution: 'The Rewrite'</h2>
            <p className="book-description">
              A 70-page debugging manual with 12 real transformation stories — from engineers and coders to dropouts, top students, and others who refused the default path and built high-leverage lives. Written by M. Adhitya
            </p>
            <ul className="book-features">
              <li className="book-feature"><span className="feature-bullet">●</span> 12 real engineering transformation stories</li>
              <li className="book-feature"><span className="feature-bullet">●</span> Actionable frameworks, not generic advice</li>
              <li className="book-feature"><span className="feature-bullet">●</span> 70 pages of concentrated insight</li>
            </ul>
            <button 
              onClick={() => window.open('https://topmate.io/m_adhitya/1868094', '_blank')}
              className="btn-primary btn-large"
            >
              Get The Rewrite version 1.0 here
              <ExternalLink size={20} />
            </button>
          </div>
          
          <motion.div 
            className="book-image-wrapper"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="book-glow"></div>
            <img 
              src="https://customer-assets.emergentagent.com/job_254b1444-d0b6-48a8-b887-8c886b299ed3/artifacts/y7djocrd_cover_book.png"
              alt="The Rewrite Book Cover"
              className="book-image"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Founder Section */}
      <motion.section className="founder-section" id="founder" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
        <div className="founder-container">
          <div className="founder-content">
            <div className="terminal-prefix small">&gt;_</div>
            <h2 className="section-title">Admin Profile</h2>
            <p className="founder-bio">
              <strong>M. Adhitya</strong> is a Computer Science Engineer and AI Researcher who treats personal growth like a software problem: <span className="text-accent">identify the bug, write the patch, deploy the fix.</span>
            </p>
            <p className="founder-sub-bio">
              Specializing in Autonomous Systems and Generative AI, he spent the first half of his degree analyzing the broken "factory model" of education, and the second half building the tools to escape it.
            </p>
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

      {/* Recognition Section - Stealth Authority */}
<motion.section 
  className="recognition-section" 
  id="authority"
  initial="hidden" 
  whileInView="visible" 
  viewport={{ once: true }} 
  variants={sectionVariants}
>
  <div className="section-wrapper text-center">
    <div className="terminal-prefix small mb-6">// EXTERNAL_VALIDATION</div>
    
    <h2 className="section-title apple-gradient mb-12">
      RECOGNIZED BY BEERBICEPS SKILLHOUSE
    </h2>

    <div className="quote-lockup">
      <blockquote className="premium-quote">
        “M Adhitya simplifies complex AI topics and shares their human impact with a wide audience.”
      </blockquote>

      <div className="quote-meta">
        <span className="source">BeerBiceps SkillHouse</span>
        <span className="dot">•</span>
        <span>September 2025</span>
        <span className="dot">•</span>
        <a 
          href="https://www.beerbicepsskillhouse.in/post/creators-who-explain-ai-in-easy-language"
          target="_blank" 
          rel="noopener noreferrer" 
          className="read-link"
        >
          Read the feature <ExternalLink size={14} />
        </a>
      </div>
    </div>

    <p className="subtle-text mt-16">
      Quiet work. Loud recognition.
    </p>
  </div>
</motion.section>

      {/* Newsletter */}
      <motion.section className="newsletter-section" id="newsletter" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
        <div className="newsletter-container">
          <div className="terminal-prefix small">&gt;_</div>
          <h2 className="newsletter-title">Join the Network</h2>
          <p className="newsletter-description">
            Join 3,000+ engineers reading <span className="text-accent">'Code and Context'</span> weekly.
          </p>
          <button 
            onClick={() => window.open('https://www.linkedin.com/newsletters/7409533765632421888/', '_blank')}
            className="btn-primary btn-large"
          >
            Subscribe on LinkedIn
            <ExternalLink size={20} />
          </button>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="dark-footer">
        <div className="footer-content">
          <p className="footer-text">© 2026 Rewrite Labs. All Systems Nominal.</p>
          <div className="footer-links">
            <a href="https://www.linkedin.com/in/loveadhitya/" target="_blank" rel="noopener noreferrer" className="footer-link">
              <Linkedin size={20} /> LinkedIn
            </a>
            <button 
              onClick={() => window.open('https://therewriteos.netlify.app/', '_blank')}
              className="btn-primary"
              style={{ marginLeft: '1rem' }}
            >
              The Rewrite OS - Our SaaS at your Service
              <ExternalLink size={18} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;