// Vector recreation of the INVESCOM "iNV" mark so it stays crisp and can take any color.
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

export function Logo({ size = 40, light = false }) {
  return (
    <span className={`brand ${light ? 'brand-light' : ''}`}>
      <LogoMark size={size} className="brand-mark" />
      <span className="brand-text">
        <span className="brand-name">INVESCOM</span>
        <span className="brand-tag">Become Independent</span>
      </span>
    </span>
  )
}
