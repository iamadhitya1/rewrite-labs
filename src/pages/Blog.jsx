import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';
import { BLOG_POSTS } from '../data/blog';

const ALL_CATEGORIES = ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];

const BLOG_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Rewrite Labs Blog',
  description: 'Practical guides on contracts, communication, data analysis, focus, and AI tools for engineers and builders.',
  url: 'https://rewritelabs.vercel.app/blog',
  publisher: {
    '@type': 'Organization',
    name: 'Rewrite Labs',
    url: 'https://rewritelabs.vercel.app',
  },
  blogPost: BLOG_POSTS.map((p) => ({
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    url: `https://rewritelabs.vercel.app/blog/${p.slug}`,
  })),
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// Format ISO date to readable string
function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = activeCategory === 'All'
    ? BLOG_POSTS
    : BLOG_POSTS.filter((p) => p.category === activeCategory);

  return (
    <div className="dark-page">
      <SEO
        title="Blog — AI Tools, Contracts, Focus & Communication Guides"
        description="Practical guides for engineers and builders: how to read contracts, fix your email tone, analyze data, stay focused, and use AI tools effectively."
        path="/blog"
        jsonLd={BLOG_JSON_LD}
      />

      {/* Header */}
      <section className="page-header-section">
        <div className="section-container">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <p className="blog-index-kicker">Rewrite Labs / Blog</p>
            <h1 className="dark-page-title">Practical guides for engineers who ship.</h1>
            <p className="dark-page-subtitle">
              No generic advice. No listicles for listicle's sake. Each article solves a
              specific problem — contracts, communication, data, focus, retention — and
              points to the tool that automates the fix.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Post Grid */}
      <section className="blog-grid-section">
        <div className="section-container">

          {/* Category filter */}
          <div className="blog-filter-row">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`blog-filter-btn${activeCategory === cat ? ' blog-filter-btn--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div
            className="blog-grid"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            {filtered.map((post) => (
              <motion.article key={post.slug} className="blog-card" variants={fadeUp}>
                <div className="blog-card-top">
                  <span className="blog-category-tag">{post.category}</span>
                  <span className="blog-read-time">
                    <Clock size={12} /> {post.readTime}
                  </span>
                </div>
                <h2 className="blog-card-title">{post.title}</h2>
                <p className="blog-card-desc">{post.description}</p>
                <div className="blog-card-footer">
                  <span className="blog-card-date">{formatDate(post.date)}</span>
                  <Link to={`/blog/${post.slug}`} className="blog-card-read">
                    Read <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.article>
            ))}
            {filtered.length === 0 && (
              <div className="blog-empty">No articles in this category yet.</div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Dev.to strip */}
      <motion.section
        className="devto-strip"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="section-container">
          <div className="devto-inner">
            <div>
              <div className="terminal-prefix small">// ALSO ON DEV.TO</div>
              <p className="devto-body">
                More articles published on Dev.to — same no-nonsense writing, broader reach.
              </p>
            </div>
            <a
              href="https://dev.to/iamadhitya"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ textDecoration: 'none', flexShrink: 0 }}
            >
              <ExternalLink size={15} /> dev.to/iamadhitya
            </a>
          </div>
        </div>
      </motion.section>

    </div>
  );
}
