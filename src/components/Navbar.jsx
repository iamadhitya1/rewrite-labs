import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SignInButton, UserButton, useUser } from '@clerk/clerk-react';
import Logo from './Logo';

const NAV_LINKS = [
  { to: '/tools',        label: 'Tools' },
  { to: '/discover',     label: 'Discover' },
  { to: '/pricing',      label: 'Pricing' },
  { to: '/open-source',  label: 'Open Source' },
  { to: '/blog',         label: 'Blog' },
  { to: '/manifesto',    label: 'Manifesto' },
  { to: '/about',        label: 'About' },
];

// Isolated component so useUser() is never called outside a ClerkProvider
function ClerkAuthWidget({ mobile, onClose }) {
  const { isSignedIn } = useUser();
  if (isSignedIn) return <UserButton afterSignOutUrl="/" userProfileUrl="/account" />;
  return (
    <SignInButton mode="modal">
      <button
        className={mobile ? 'btn-primary' : 'btn-secondary'}
        style={!mobile ? { padding: '10px 18px', fontSize: '14px', minHeight: '40px' } : undefined}
        onClick={onClose}
      >
        Sign in
      </button>
    </SignInButton>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  // During react-snap prerender navigator.webdriver = true — skip Clerk widgets
  const isPrerender = typeof navigator !== 'undefined' && navigator.webdriver;

  const linkClass = ({ isActive }) =>
    isActive ? 'dark-nav-link nav-active' : 'dark-nav-link';

  return (
    <nav className="dark-header">
      <div className="dark-header-content">
        <Link to="/" className="dark-logo" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Logo />
        </Link>

        {/* Desktop */}
        <div className="dark-nav">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClass}>
              {label}
            </NavLink>
          ))}
          <Link to="/tools" className="btn-primary navbar-cta" style={{ textDecoration: 'none' }}>
            Try free →
          </Link>
          {!isPrerender && <ClerkAuthWidget />}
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
          {!isPrerender && <ClerkAuthWidget mobile onClose={() => setOpen(false)} />}
        </div>
      )}
    </nav>
  );
}
