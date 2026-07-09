/**
 * SEO component — per-page meta tags, Open Graph, Twitter Card, canonical URL.
 * Wrap each page with <SEO title="…" description="…" path="/…" jsonLd={…} />
 */
import { Helmet } from 'react-helmet-async';

const DOMAIN     = 'https://rewritelabs.vercel.app';
const SITE_NAME  = 'Rewrite Labs';
const OG_IMAGE   = `${DOMAIN}/og.png`;          // 1200×630 brand image (add to /public)
const FALLBACK_OG = 'https://customer-assets.emergentagent.com/job_254b1444-d0b6-48a8-b887-8c886b299ed3/artifacts/y7djocrd_cover_book.png';

export default function SEO({
  title,
  description,
  path   = '/',
  image,
  jsonLd,
}) {
  const fullTitle = !title
    ? `${SITE_NAME} — Free AI Tools for Engineers & Builders`
    : title.includes(SITE_NAME)
      ? title
      : `${title} | ${SITE_NAME}`;

  const url = `${DOMAIN}${path}`;
  const img = image || FALLBACK_OG;

  return (
    <Helmet>
      {/* ── Primary ── */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* ── Open Graph ── */}
      <meta property="og:site_name"   content={SITE_NAME} />
      <meta property="og:type"        content="website" />
      <meta property="og:title"       content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url"         content={url} />
      <meta property="og:image"       content={img} />
      <meta property="og:image:width"  content="1200" />
      <meta property="og:image:height" content="630" />

      {/* ── Twitter ── */}
      <meta name="twitter:card"        content="summary_large_image" />
      <meta name="twitter:site"        content="@loveadhitya" />
      <meta name="twitter:title"       content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image"       content={img} />

      {/* ── JSON-LD ── */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
}
