import { Link } from 'react-router-dom';
import { Linkedin } from 'lucide-react';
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
          <a
            href="https://www.linkedin.com/in/loveadhitya/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link footer-social"
          >
            <Linkedin size={15} /> LinkedIn
          </a>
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
          <Link to="/blog"      className="footer-link">Blog</Link>
          <Link to="/manifesto" className="footer-link">Manifesto</Link>
          <Link to="/about"     className="footer-link">About</Link>
          <Link to="/legal"     className="footer-link">Legal</Link>
          <a
            href="https://topmate.io/m_adhitya/1868094"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            The Book
          </a>
          <a
            href="https://www.linkedin.com/newsletters/7409533765632421888/"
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
