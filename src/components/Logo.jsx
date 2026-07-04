export default function Logo() {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px' }}>
      {/* >| terminal mark */}
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <filter id="logo-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g filter="url(#logo-glow)">
          {/* > chevron */}
          <path
            d="M3 4.5 L10.5 11 L3 17.5"
            stroke="#39FF14"
            strokeWidth="2.2"
            strokeLinecap="square"
            strokeLinejoin="miter"
            fill="none"
          />
          {/* | cursor block */}
          <rect x="13" y="4.5" width="5.5" height="13" fill="#39FF14" />
        </g>
      </svg>

      {/* wordmark */}
      <span style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif',
        fontSize: '15px',
        fontWeight: 600,
        letterSpacing: '-0.02em',
        color: '#f5f5f7',
      }}>
        Rewrite Labs
      </span>
    </span>
  );
}
