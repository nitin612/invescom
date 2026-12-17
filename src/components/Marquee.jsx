import { STOCKS } from '../data/site'
import { LogoMark } from './Logo'

export default function Marquee() {
  // Duplicate the list so the CSS loop is seamless
  const items = [...STOCKS, ...STOCKS, ...STOCKS]
  return (
    <div className="marquee" aria-label="Stocks from our track record">
      <div className="marquee-track">
        {items.map((s, i) => (
          <span key={i} className="marquee-item">
            <LogoMark size={14} className="marquee-mark" />
            <strong>{s.name}</strong>
            <span>{s.sector}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
