import React, { useState } from 'react';
import { Menu, X, AlertTriangle, BatteryLow, ShieldAlert, ExternalLink, Linkedin, Code, Cpu } from 'lucide-react';

const Home = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const bugs = [
    {
      icon: AlertTriangle,
      title: 'Tutorial Hell',
      description: 'You keep watching videos but never actually build anything yourself.'
    },
    {
      icon: BatteryLow,
      title: 'Burnout',
      description: 'You’re exhausted because your work habits and processes are broken.'
    },
    {
      icon: ShieldAlert,
      title: 'Perfectionism',
      description: 'You’re scared it’s not perfect — so you never ship anything.'
    }
  ];

  return (
    <div className="dark-page">
      {/* Navbar */}
      <nav className="dark-header">
        <div className="dark-header-content">
          <div className="dark-logo">Rewrite Labs</div>
          
          {/* Desktop Navigation */}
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

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="mobile-menu">
            <a href="#manifesto" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Manifesto</a>
            <a href="#manual" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>The Manual</a>
            <a href="#founder" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Founder</a>
            <a href="#newsletter" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Newsletter</a>
            <button 
              onClick={() => window.open('https://topmate.io/m_adhitya/1868094', '_blank')}
              className="btn-primary w-full"
            >
              Get The Rewrite
              <ExternalLink size={18} />
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="terminal-prefix">&gt;_</div>
          <h1 className="hero-title">
            Fixing how engineers actually work and grow.
          </h1>
          <p className="hero-subtitle">
            The old education system treats people like products on a factory line — and it's failing most engineers.<br />
            We treat your career like software: <span className="text-accent">find the bugs, write the fixes, ship better versions of yourself.</span><br />
            Stop just consuming content. Start building and shipping real work.
          </p>
          <div className="hero-buttons">
            <button 
              onClick={() => window.open('https://topmate.io/m_adhitya/1868094', '_blank')}
              className="btn-primary btn-large"
            >
              Download the Manual (v1.0)
              <ExternalLink size={20} />
            </button>
            <button 
              onClick={() => document.getElementById('manifesto')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary btn-large"
            >
              Read the Manifesto
            </button>
          </div>
        </div>
      </section>

      {/* System Errors Section */}
      <section className="errors-section" id="manifesto">
        <div className="section-container">
          <div className="section-header">
            <div className="terminal-prefix small">&gt;_</div>
            <h2 className="section-title">Common Bugs We See</h2>
          </div>
          
          <div className="bugs-grid">
            {bugs.map((bug, index) => {
              const Icon = bug.icon;
              return (
                <div key={index} className="bug-card">
                  <div className="bug-icon-wrapper">
                    <Icon size={32} className="bug-icon" />
                  </div>
                  <h3 className="bug-title">{bug.title}</h3>
                  <p className="bug-description">{bug.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Book Section */}
      <section className="book-section" id="manual">
        <div className="book-container">
          <div className="book-content">
            <div className="terminal-prefix small">&gt;_</div>
            <h2 className="book-title">The  Solution: 'The Rewrite'</h2>
            <p className="book-description">
              A 70-page manual with 12 real stories of people who broke free from the default path. Written by M. Adhitya.
            </p>
            <ul className="book-features">
              <li className="book-feature">
                <span className="feature-bullet">●</span>
                12 true stories of people who changed their trajectory
              </li>
              <li className="book-feature">
                <span className="feature-bullet">●</span>
                Practical frameworks you can actually use (no generic motivation)
              </li>
              <li className="book-feature">
                <span className="feature-bullet">●</span>
                70 pages — dense, no filler
              </li>
            </ul>
            <button 
              onClick={() => window.open('https://topmate.io/m_adhitya/1868094', '_blank')}
              className="btn-primary btn-large"
            >
              Get The Rewrite v1.0
              <ExternalLink size={20} />
            </button>
          </div>
          
          <div className="book-image-wrapper">
            <div className="book-glow"></div>
            <img 
              src="https://customer-assets.emergentagent.com/job_254b1444-d0b6-48a8-b887-8c886b299ed3/artifacts/y7djocrd_cover_book.png"
              alt="The Rewrite Book Cover"
              className="book-image"
            />
          </div>
        </div>
      </section>

      {/* FOUNDER PROFILE SECTION */}
      <section className="founder-section" id="founder">
        <div className="founder-container">
          
          {/* TEXT SIDE */}
          <div className="founder-content">
            <div className="terminal-prefix small">&gt;_</div>
            <h2 className="section-title">About the Founder</h2>
            
            <p className="founder-bio">
              <strong>M. Adhitya</strong> is a computer science engineer and AI researcher who treats personal growth exactly like debugging code: <span className="text-accent">spot the bug, write the patch, deploy the fix.</span>
            </p>
            
            <p className="founder-sub-bio">
              I specialize in Autonomous Systems and Generative AI. During my degree I spent the first half studying why the standard education model fails engineers — and the second half building real ways to escape it.
            </p>

            <div className="founder-badges">
              <div className="badge"><Code size={14} /> AI Engineer</div>
              <div className="badge"><Cpu size={14} /> Microsoft Certified</div>
            </div>
          </div>

          {/* IMAGE SIDE */}
          <div className="founder-image-wrapper">
            <div className="founder-card">
              <img src="/founder.png" alt="M. Adhitya" className="founder-img" />
              <div className="corner-tl"></div>
              <div className="corner-br"></div>
            </div>
          </div>

        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section" id="newsletter">
        <div className="newsletter-container">
          <div className="terminal-prefix small">&gt;_</div>
          <h2 className="newsletter-title">Join the Newsletter</h2>
          <p className="newsletter-description">
            Over 3,000 engineers read <span className="text-accent">Code and Context</span> every week — real talk about code, careers, AI, and actually shipping things.
          </p>
          <button 
            onClick={() => window.open('https://www.linkedin.com/newsletters/7409533765632421888/', '_blank')}
            className="btn-primary btn-large"
          >
            Subscribe on LinkedIn
            <ExternalLink size={20} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="dark-footer">
        <div className="footer-content">
          <p className="footer-text">© 2026 Rewrite Labs. All Systems Nominal.</p>
          <div className="footer-links">
            <a 
              href="https://www.linkedin.com/in/loveadhitya/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="footer-link"
            >
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;