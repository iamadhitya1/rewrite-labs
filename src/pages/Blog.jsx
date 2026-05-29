import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Tag } from 'lucide-react';
import SEO from '../components/SEO';
import { BLOG_POSTS } from '../data/blog';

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
          <motion.div
            className="blog-grid"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            {BLOG_POSTS.map((post) => (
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
          </motion.div>
        </div>
      </section>

    </div>
  );
}
