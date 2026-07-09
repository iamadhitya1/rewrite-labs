import { useUser, SignInButton, SignOutButton } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';
import { useRewritePro } from '../hooks/useRewritePro';
import { ArrowRight, CheckCircle, Circle } from 'lucide-react';
import SEO from '../components/SEO';

const TOOLS = [
  { name: 'Unclause',    url: 'https://unclause-rwl.vercel.app/' },
  { name: 'ToneFix',     url: 'https://tonefix-rwl.vercel.app/' },
  { name: 'FocusVision', url: 'https://focusvision-rwl.vercel.app/' },
  { name: 'Lectura.AI',  url: 'https://lectura-rwl.vercel.app/' },
  { name: 'DataPulse',   url: 'https://datapulse-rwl.vercel.app/' },
  { name: 'Sage',        url: 'https://joinsage.vercel.app/' },
  { name: 'Nura',        url: 'https://meetnura.vercel.app/' },
  { name: 'Rewrite OS',  url: 'https://rewriteos-rwl.vercel.app/' },
];

// During react-snap prerender navigator.webdriver = true — skip Clerk widgets
const isPrerender = typeof navigator !== 'undefined' && navigator.webdriver;

function SignedOutAccount() {
  return (
    <div className="dark-page">
      <SEO title="Account — Rewrite Labs" description="Sign in to manage your Rewrite Labs account." path="/account" />
      <section className="page-header-section">
        <div className="section-container" style={{ textAlign: 'center' }}>
          <div className="terminal-prefix small">// ACCOUNT</div>
          <h1 className="page-hero-title">Sign in to continue</h1>
          <p className="page-hero-subtitle">Access your account, subscription, and all 8 tools.</p>
          <div style={{ marginTop: '32px' }}>
            {!isPrerender && (
              <SignInButton mode="modal">
                <button className="btn-primary">Sign in</button>
              </SignInButton>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

// Isolated so useUser() is never called outside a ClerkProvider
function AccountGate() {
  const { user, isLoaded } = useUser();
  const { isPro, plan } = useRewritePro();

  if (!isLoaded) return null;

  if (!user) return <SignedOutAccount />;

  return (
    <div className="dark-page">
      <SEO title="Account — Rewrite Labs" description="Manage your Rewrite Labs account and subscription." path="/account" />

      <section className="page-header-section">
        <div className="section-container">
          <div className="terminal-prefix small">// ACCOUNT</div>
          <h1 className="page-hero-title">Your Account</h1>
        </div>
      </section>

      <section className="account-section">
        <div className="section-container">
          <div className="account-grid">

            {/* Profile card */}
            <div className="account-card">
              <p className="account-card-label">// PROFILE</p>
              <p className="account-name">{user.fullName || user.username || 'No name set'}</p>
              <p className="account-email">{user.primaryEmailAddress?.emailAddress}</p>
              <div style={{ marginTop: '20px' }}>
                <SignOutButton>
                  <button className="btn-secondary" style={{ fontSize: '12px' }}>Sign out</button>
                </SignOutButton>
              </div>
            </div>

            {/* Subscription card */}
            <div className="account-card">
              <p className="account-card-label">// SUBSCRIPTION</p>
              {isPro ? (
                <>
                  <div className="account-plan-badge account-plan-badge--pro">Pro — Active</div>
                  <p className="account-plan-desc">All 8 tools unlocked. Founding member pricing locked in.</p>
                </>
              ) : (
                <>
                  <div className="account-plan-badge account-plan-badge--free">Free Plan</div>
                  <p className="account-plan-desc">Upgrade to Pro to unlock all 8 tools with no limits.</p>
                  <Link to="/pricing" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px', marginTop: '16px', fontSize: '13px' }}>
                    Upgrade to Pro <ArrowRight size={14} />
                  </Link>
                </>
              )}
            </div>

          </div>

          {/* Tools access */}
          <div className="account-tools">
            <p className="account-card-label">// YOUR TOOLS</p>
            <div className="account-tools-grid">
              {TOOLS.map((tool) => (
                <a
                  key={tool.name}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="account-tool-row"
                >
                  {isPro || tool.name === 'Rewrite OS'
                    ? <CheckCircle size={14} className="account-tool-icon account-tool-icon--active" />
                    : <Circle size={14} className="account-tool-icon account-tool-icon--free" />
                  }
                  <span className="account-tool-name">{tool.name}</span>
                  <ArrowRight size={12} className="account-tool-arrow" />
                </a>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

export default function Account() {
  if (isPrerender) return <SignedOutAccount />;
  return <AccountGate />;
}
