import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ExternalLink } from 'lucide-react';

const NAV_LINKS = [
  { to: '/tools',      label: 'Tools' },
  { to: '/blog',       label: 'Blog' },
  { to: '/manifesto',  label: 'Manifesto' },
  { to: '/about',      label: 'About' },
  { to: '/legal',      label: 'Legal' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive ? 'dark-nav-link nav-active' : 'dark-nav-link';

  return (
    <nav className="dark-header">
      <div className="dark-header-content">
        <Link to="/" className="dark-logo" style={{ textDecoration: 'none', color: 'inherit' }}>
          Rewrite Labs
        </Link>

        {/* Desktop */}
        <div className="dark-nav">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClass}>
              {label}
            </NavLink>
          ))}
          <a
            href="https://www.linkedin.com/in/loveadhitya/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ textDecoration: 'none' }}
          >
            Follow <ExternalLink size={14} />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="mobile-menu-btn"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="mobile-menu">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className="mobile-menu-link"
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          <a
            href="https://www.linkedin.com/in/loveadhitya/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ textDecoration: 'none' }}
            onClick={() => setOpen(false)}
          >
            Follow <ExternalLink size={14} />
          </a>
        </div>
      )}
    </nav>
  );
}
