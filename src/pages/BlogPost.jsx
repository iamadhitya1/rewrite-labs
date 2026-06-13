import { lazy, Suspense } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Clock, Calendar, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';
import { BLOG_POSTS } from '../data/blog';

// Lazy-loaded post components — each becomes its own JS chunk
const POST_COMPONENTS = {
  'understand-employment-contract':        lazy(() => import('../content/posts/understand-employment-contract')),
  'passive-aggressive-work-emails':        lazy(() => import('../content/posts/passive-aggressive-work-emails')),
  'analyze-csv-without-excel':             lazy(() => import('../content/posts/analyze-csv-without-excel')),
  'free-ai-tools-engineers-2025':          lazy(() => import('../content/posts/free-ai-tools-engineers-2025')),
  'stay-focused-working-from-home':        lazy(() => import('../content/posts/stay-focused-working-from-home')),
  'free-ai-tools-engineering-students-india': lazy(() => import('../content/posts/free-ai-tools-engineering-students-india')),
  'how-to-read-research-paper-retain':     lazy(() => import('../content/posts/how-to-read-research-paper-retain')),
  'freelance-contract-checklist':          lazy(() => import('../content/posts/freelance-contract-checklist')),
};

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}

const fadeUp = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

function getRelated(currentSlug, currentCategory) {
  const others = BLOG_POSTS.filter((p) => p.slug !== currentSlug);
  const sameCategory = others.filter((p) => p.category === currentCategory);
  const different    = others.filter((p) => p.category !== currentCategory);
  return [...sameCategory, ...different].slice(0, 3);
}

export default function BlogPost() {
  const { slug } = useParams();
  const meta = BLOG_POSTS.find((p) => p.slug === slug);
  const PostContent = POST_COMPONENTS[slug];

  if (!meta || !PostContent) return <Navigate to="/" replace />;

  const related = getRelated(slug, meta.category);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    author: {
      '@type': 'Person',
      name: 'M. Adhitya',
      url: 'https://www.linkedin.com/in/loveadhitya/',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Rewrite Labs',
      url: 'https://rewritelabs.vercel.app',
    },
    url: `https://rewritelabs.vercel.app/blog/${meta.slug}`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://rewritelabs.vercel.app/blog/${meta.slug}`,
    },
  };

  return (
    <div className="dark-page">
      <SEO
        title={meta.title}
        description={meta.description}
        path={`/blog/${meta.slug}`}
        jsonLd={jsonLd}
      />

      <div className="blog-post-page">
        <div className="section-container">

          {/* Back link */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <Link to="/blog" className="blog-back-link">
              <ArrowLeft size={15} /> Back to Blog
            </Link>
          </motion.div>

          {/* Article header */}
          <motion.header
            className="blog-post-header"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <div className="blog-post-meta-row">
              <span className="blog-category-tag">{meta.category}</span>
              <span className="blog-read-time"><Clock size={12} /> {meta.readTime}</span>
              <span className="blog-read-time"><Calendar size={12} /> {formatDate(meta.date)}</span>
            </div>
            <h1 className="blog-post-title">{meta.title}</h1>
            <p className="blog-post-intro">{meta.description}</p>
            <div className="blog-post-byline">
              By <span className="blog-post-author">M. Adhitya</span>
              &nbsp;·&nbsp; Rewrite Labs
            </div>
          </motion.header>

          {/* Article body — lazy loaded */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <Suspense fallback={<div className="blog-post-loading">Loading article...</div>}>
              <PostContent />
            </Suspense>
          </motion.div>

          {/* Tool CTA */}
          {meta.tool && meta.toolUrl && meta.tool !== 'Rewrite Labs' && (
            <motion.div
              className="article-cta-box"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="article-cta-label">// TRY THE TOOL</span>
              <h3 className="article-cta-title">
                {meta.tool} — free to start, no credit card.
              </h3>
              <p className="article-cta-desc">
                This article walks through problems that {meta.tool} solves automatically.
                Free tier available — takes 30 seconds to try.
              </p>
              <a
                href={meta.toolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ textDecoration: 'none', alignSelf: 'flex-start' }}
              >
                Try {meta.tool} Free <ExternalLink size={15} />
              </a>
            </motion.div>
          )}

          {/* Related articles */}
          {related.length > 0 && (
            <motion.div
              className="blog-related-section"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="terminal-prefix small">// READ NEXT</div>
              <div className="blog-related-grid">
                {related.map((post) => (
                  <Link
                    key={post.slug}
                    to={`/blog/${post.slug}`}
                    className="blog-related-card"
                  >
                    <span className="blog-category-tag">{post.category}</span>
                    <p className="blog-related-title">{post.title}</p>
                    <span className="blog-related-cta">
                      Read <ArrowRight size={12} />
                    </span>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}

          {/* Back link */}
          <div className="blog-post-footer">
            <Link to="/blog" className="blog-back-link">
              <ArrowLeft size={15} /> Back to Blog
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
