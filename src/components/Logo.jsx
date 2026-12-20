// Vector version of the INVESCOM "iNV" mark, so it stays crisp and takes any colour.
export function LogoMark({ size = 40, className = '' }) {
  return (
    <svg
      viewBox="100 60 1430 1270"
      width={size}
      height={size}
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <polygon points="120,80 215,195 215,305 120,190" />
      <polygon points="120,270 215,385 215,1030 120,1030" />
      <polygon points="272,275 708,780 708,262 805,375 805,1030 380,560 380,1030 272,1030" />
      <polygon points="835,815 940,925 1510,390 835,1310" />
    </svg>
  )
}

export function Wordmark({ light = false }) {
  return (
    <span className={`wordmark ${light ? 'wordmark-light' : ''}`}>
      <LogoMark size={34} className="wordmark-mark" />
      <span className="wordmark-text">
        <span className="wordmark-name">INVESCOM</span>
        <span className="wordmark-tag">Become Independent</span>
      </span>
    </span>
  )
}

// The tick from the logo, used as a small marker across the site.
export function Tick({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={`tick ${className}`} aria-hidden="true">
      <path d="M3 11 5.7 13.9 20.6 0 3 24Z" fill="currentColor" />
    </svg>
  )
}
