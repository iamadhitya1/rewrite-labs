import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const Section = ({ id, title, children }) => (
  <div className="legal-section" id={id}>
    <h2 className="legal-section-title">{title}</h2>
    {children}
  </div>
);

const Sub = ({ children }) => <h3 className="legal-sub-title">{children}</h3>;
const P   = ({ children }) => <p  className="legal-body">{children}</p>;
const Ul  = ({ items })    => (
  <ul className="legal-list">
    {items.map((item, i) => <li key={i}>{item}</li>)}
  </ul>
);

export default function Legal() {
  return (
    <div className="dark-page">

      <SEO
        title="Privacy Policy, Terms & Refund Policy"
        description="Rewrite Labs privacy policy, terms and conditions, and 7-day money-back guarantee on all Pro subscriptions. Contact: rewritelabshq@gmail.com."
        path="/legal"
      />

      {/* ── PAGE HEADER ── */}
      <section className="page-header-section">
        <div className="section-container">
          <div className="terminal-prefix small">// LEGAL</div>
          <h1 className="page-hero-title">Legal</h1>
          <p className="page-hero-subtitle">
            Privacy Policy · Terms &amp; Conditions · Refund Policy · Contact
          </p>
          <p className="legal-meta-note">
            Operated by <span className="text-accent">Rewrite Labs</span> · Last updated June 2026
          </p>
        </div>
      </section>

      {/* ── ANCHOR NAV ── */}
      <div className="legal-anchor-nav">
        <a href="#privacy"  className="legal-anchor-link">Privacy Policy</a>
        <a href="#terms"    className="legal-anchor-link">Terms &amp; Conditions</a>
        <a href="#refund"   className="legal-anchor-link">Refund Policy</a>
        <a href="#contact"  className="legal-anchor-link">Contact</a>
      </div>

      {/* ── CONTENT ── */}
      <div className="legal-content-wrap">
        <div className="legal-content">

          {/* PRIVACY */}
          <Section id="privacy" title="Privacy Policy">
            <P>Rewrite Labs operates rewritelabs.vercel.app and the associated product suite. We take your privacy seriously.</P>

            <Sub>What we collect</Sub>
            <Ul items={[
              'Website analytics — anonymous page-view data via Microsoft Clarity. No personal data is captured at the website level.',
              'For products with accounts (Unclause, ToneFix, FocusVision, Lectura.AI, DataPulse, Sage, Nura, and rewritelabs.vercel.app) — name and email via Clerk (Google or email sign-in). Subscription status is stored in Clerk account metadata.',
              'Newsletter — operated via LinkedIn. Data is governed by LinkedIn\'s Privacy Policy.',
            ]} />

            <Sub>What we do NOT collect</Sub>
            <Ul items={[
              'Documents uploaded to Unclause, Lectura.AI, and DataPulse are parsed in your browser and never uploaded to our servers.',
              'Message content analyzed by ToneFix is processed in real-time and never stored or logged on our servers.',
              'Webcam data processed by FocusVision never leaves your device — all detection runs locally in your browser.',
              'We do not sell or share your personal data with third parties for marketing.',
            ]} />

            <Sub>Third-party services</Sub>
            <Ul items={[
              'Clerk — authentication for all Rewrite Labs products with accounts. Governed by Clerk\'s Privacy Policy.',
              'Razorpay — payment processing for all Pro subscriptions (individual and bundle). Governed by Razorpay\'s Privacy Policy.',
              'Groq — AI inference across all Rewrite Labs tools. Content is processed transiently per Groq\'s terms.',
              'Microsoft Clarity — anonymous analytics on this website.',
            ]} />

            <Sub>Data deletion</Sub>
            <P>To delete your account and associated data, email <a href="mailto:rewritelabshq@gmail.com" className="legal-link-accent">rewritelabshq@gmail.com</a> and we will process your request within 7 business days.</P>
          </Section>

          {/* TERMS */}
          <Section id="terms" title="Terms & Conditions">
            <P>By using rewritelabs.vercel.app or any Rewrite Labs product, you agree to these terms. Rewrite Labs reserves the right to update these terms; continued use constitutes acceptance.</P>

            <Sub>Use of products</Sub>
            <Ul items={[
              'All Rewrite Labs tools are provided for personal and professional use.',
              'You must not use any tool to process confidential third-party data without proper authorisation.',
              'You must not abuse, reverse-engineer, or attempt to overload any product or API.',
              'Free tiers are provided as-is with no uptime guarantee.',
            ]} />

            <Sub>Subscriptions</Sub>
            <Ul items={[
              'Individual Pro plans — Unclause, ToneFix, FocusVision, Lectura.AI, DataPulse: ₹199/month. Sage, Nura: ₹399/month. Billed via Razorpay.',
              'Rewrite Labs Pro Bundle — all 8 tools: ₹599/month or ₹3,999/year (₹333/month). Billed via Razorpay on rewritelabs.vercel.app.',
              'You may purchase either an individual tool plan or the bundle — not both simultaneously for the same tool.',
              'Subscriptions auto-renew. You may cancel at any time; access continues until the end of the current billing period.',
              'Price lock: existing subscribers keep their current price as long as their subscription remains active and uninterrupted, even if we raise prices for new subscribers in the future.',
            ]} />

            <Sub>AI-generated content</Sub>
            <P>All Rewrite Labs tools use AI to generate suggestions, rewrites, analyses, and insights. These are suggestions only. Always review AI output before acting on it. Rewrite Labs is not liable for any outcomes resulting from acting on AI-generated content.</P>

            <Sub>Intellectual property</Sub>
            <P>All content, branding, code, and tools at Rewrite Labs are the property of Rewrite Labs. You may not reproduce or redistribute any part of any product without explicit written permission.</P>

            <Sub>Limitation of liability</Sub>
            <P>Rewrite Labs tools are provided "as is" without warranties of any kind. We are not liable for any direct, indirect, or consequential damages arising from use of any product.</P>
          </Section>

          {/* REFUND */}
          <Section id="refund" title="Refund Policy">
            <P>
              We offer a <strong style={{ color: 'var(--text-primary)' }}>7-day money-back guarantee</strong> on all
              Pro subscriptions across all Rewrite Labs products.
            </P>

            <Sub>Eligible products</Sub>
            <Ul items={[
              'Rewrite Labs Pro Bundle (Monthly and Yearly)',
              'Unclause Pro (Monthly and Yearly)',
              'ToneFix Pro (Monthly and Yearly)',
              'FocusVision Pro (Monthly and Yearly)',
              'Lectura.AI Pro (Monthly and Yearly)',
              'DataPulse Pro (Monthly and Yearly)',
              'Sage Pro (Monthly and Yearly)',
              'Nura Pro (Monthly and Yearly)',
              'Any future Pro product launched by Rewrite Labs, unless stated otherwise at launch.',
            ]} />

            <Sub>How to request a refund</Sub>
            <P>Email <a href="mailto:rewritelabshq@gmail.com" className="legal-link-accent">rewritelabshq@gmail.com</a> within 7 days of your purchase with the subject line "Refund Request — [Product Name]". Include the email address used to sign up and your Razorpay payment ID if available.</P>
            <P>We will process your refund within 5–7 business days. The refund will be credited to your original payment method.</P>

            <Sub>After 7 days</Sub>
            <P>Refunds are not available after the 7-day window. You may cancel your subscription at any time to stop future charges, but past payments are non-refundable after this period.</P>

            <Sub>Free tools</Sub>
            <P>All free-tier tools require no payment, so no refund is applicable.</P>
          </Section>

          {/* CONTACT */}
          <Section id="contact" title="Contact">
            <P>For questions about these policies, subscription issues, refund requests, or data deletion:</P>
            <div className="legal-contact-box">
              <p><strong style={{ color: 'var(--text-primary)' }}>Rewrite Labs</strong></p>
              <p>Email: <a href="mailto:rewritelabshq@gmail.com" className="legal-link-accent">rewritelabshq@gmail.com</a></p>
              <p>WhatsApp: <a href="https://wa.me/918356047757" target="_blank" rel="noopener noreferrer" className="legal-link-accent">+91 83560 47757</a></p>
              <p>LinkedIn: <a href="https://www.linkedin.com/in/loveadhitya/" target="_blank" rel="noopener noreferrer" className="legal-link-accent">linkedin.com/in/loveadhitya</a></p>
              <p style={{ marginTop: '12px', fontSize: '13px', color: 'var(--text-muted)' }}>Response time: within 2 business days</p>
            </div>
          </Section>

        </div>
      </div>

    </div>
  );
}
