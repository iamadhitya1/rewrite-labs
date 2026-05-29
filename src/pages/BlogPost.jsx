import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, Tag } from 'lucide-react';
import SEO from '../components/SEO';
import { BLOG_POSTS } from '../data/blog';

// Static registry — one import per post file
import P1 from '../content/posts/understand-employment-contract';
import P2 from '../content/posts/passive-aggressive-work-emails';
import P3 from '../content/posts/analyze-csv-without-excel';
import P4 from '../content/posts/free-ai-tools-engineers-2025';
import P5 from '../content/posts/stay-focused-working-from-home';
import P6 from '../content/posts/free-ai-tools-engineering-students-india';
import P7 from '../content/posts/how-to-read-research-paper-retain';
import P8 from '../content/posts/freelance-contract-checklist';

const POST_COMPONENTS = {
  'understand-employment-contract':      P1,
  'passive-aggressive-work-emails':      P2,
  'analyze-csv-without-excel':           P3,
  'free-ai-tools-engineers-2025':        P4,
  'stay-focused-working-from-home':      P5,
  'free-ai-tools-engineering-students-india': P6,
  'how-to-read-research-paper-retain':   P7,
  'freelance-contract-checklist':        P8,
};

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function BlogPost() {
  const { slug } = useParams();
  const meta = BLOG_POSTS.find((p) => p.slug === slug);
  const PostContent = POST_COMPONENTS[slug];

  // 404 — redirect home if slug not found
  if (!meta || !PostContent) {
    return <Navigate to="/" replace />;
  }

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
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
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
              <span className="blog-read-time">
                <Clock size={12} /> {meta.readTime}
              </span>
              <span className="blog-read-time">
                <Calendar size={12} /> {formatDate(meta.date)}
              </span>
            </div>
            <h1 className="blog-post-title">{meta.title}</h1>
            <p className="blog-post-intro">{meta.description}</p>
            <div className="blog-post-byline">
              By <span className="blog-post-author">M. Adhitya</span>
              &nbsp;·&nbsp; Rewrite Labs
            </div>
          </motion.header>

          {/* Article body */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <PostContent />
          </motion.div>

          {/* Footer: related tool + back link */}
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
