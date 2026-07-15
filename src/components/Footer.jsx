import { Link } from 'react-router-dom';
import { Linkedin, Github, Instagram, BookOpen, Code2 } from 'lucide-react';
import { PRODUCTS } from '../data/products';

export default function Footer() {
  return (
    <footer className="dark-footer">
      <div className="footer-grid">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo" style={{ textDecoration: 'none', color: 'inherit' }}>
            Rewrite Labs
          </Link>
          <p className="footer-tagline">Debug your life. Ship real work.</p>
          <p className="footer-free-note">Free to start · Pro when you're ready</p>
          <div className="footer-socials">
            <a
              href="https://www.linkedin.com/in/loveadhitya/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link footer-social"
            >
              <Linkedin size={15} /> LinkedIn
            </a>
            <a
              href="https://github.com/iamadhitya1"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link footer-social"
            >
              <Github size={15} /> GitHub
            </a>
            <a
              href="https://www.instagram.com/iamadhitya1/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link footer-social"
            >
              <Instagram size={15} /> Instagram
            </a>
            <a
              href="https://dev.to/iamadhitya"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link footer-social"
            >
              <Code2 size={15} /> Dev.to
            </a>
            <a
              href="https://medium.com/@m_adhitya_"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link footer-social"
            >
              <BookOpen size={15} /> Medium
            </a>
            <a
              href="https://buymeacoffee.com/m_adhitya_"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link footer-social footer-bmc"
            >
              ☕ Support
            </a>
          </div>
        </div>

        {/* Tools — driven by products.js, stays in sync automatically */}
        <div className="footer-col">
          <p className="footer-col-title">Tools</p>
          {PRODUCTS.map((p) => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              {p.name}
            </a>
          ))}
        </div>

        {/* Company */}
        <div className="footer-col">
          <p className="footer-col-title">Rewrite Labs</p>
          <Link to="/pricing"     className="footer-link">Pricing</Link>
          <Link to="/account"     className="footer-link">Account</Link>
          <Link to="/open-source" className="footer-link">Open Source</Link>
          <Link to="/changelog"   className="footer-link">Changelog</Link>
          <Link to="/blog"        className="footer-link">Blog</Link>
          <Link to="/manifesto"   className="footer-link">Manifesto</Link>
          <Link to="/about"       className="footer-link">About</Link>
          <Link to="/legal"       className="footer-link">Legal</Link>
          <a
            href="mailto:rewritelabshq@gmail.com?subject=Rewrite%20Labs%20Support"
            className="footer-link"
          >
            Contact / Support
          </a>
          <a
            href="https://topmate.io/m_adhitya/1868094"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            The Book
          </a>
          <a
            href="https://adhitya.beehiiv.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Newsletter
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p className="footer-text">© 2026 Rewrite Labs. All Systems Nominal.</p>
        <Link to="/legal" className="footer-text footer-legal-link">
          Privacy · Terms · Refund
        </Link>
      </div>
    </footer>
  );
}
