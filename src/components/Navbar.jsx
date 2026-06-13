import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SignInButton, UserButton, useUser } from '@clerk/clerk-react';

const NAV_LINKS = [
  { to: '/tools',        label: 'Tools' },
  { to: '/pricing',      label: 'Pricing' },
  { to: '/open-source',  label: 'Open Source' },
  { to: '/blog',         label: 'Blog' },
  { to: '/manifesto',    label: 'Manifesto' },
  { to: '/about',        label: 'About' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isSignedIn } = useUser();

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
          {isSignedIn ? (
            <UserButton afterSignOutUrl="/" userProfileUrl="/account" />
          ) : (
            <SignInButton mode="modal">
              <button className="btn-primary">Sign in</button>
            </SignInButton>
          )}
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
          {isSignedIn ? (
            <UserButton afterSignOutUrl="/" userProfileUrl="/account" />
          ) : (
            <SignInButton mode="modal">
              <button className="btn-primary" onClick={() => setOpen(false)}>Sign in</button>
            </SignInButton>
          )}
        </div>
      )}
    </nav>
  );
}
