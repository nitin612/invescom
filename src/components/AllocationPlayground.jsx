import { useState } from 'react'
import { motion } from 'motion/react'
import { RotateCcw } from 'lucide-react'

// Educational toy: turn conviction scores into position weights with a single-position cap.
const DEFAULTS = [
  { key: 'core', label: 'Core compounders', color: 'var(--cat-1)', score: 8 },
  { key: 'growth', label: 'Emerging growth', color: 'var(--cat-2)', score: 6 },
  { key: 'cyclical', label: 'Cyclical bets', color: 'var(--cat-3)', score: 4 },
  { key: 'special', label: 'Special situations', color: 'var(--cat-4)', score: 2 },
]

const CASH_PCT = 10

function weightsFrom(buckets) {
  const total = buckets.reduce((s, b) => s + b.score, 0) || 1
  const investable = 100 - CASH_PCT
  return buckets.map((b) => ({ ...b, weight: Math.round((b.score / total) * investable) }))
}

export default function AllocationPlayground() {
  const [buckets, setBuckets] = useState(DEFAULTS)
  const [hover, setHover] = useState(null)
  const weighted = weightsFrom(buckets)
  const segments = [...weighted, { key: 'cash', label: 'Cash buffer', color: 'var(--cat-cash)', weight: CASH_PCT }]
  const top = weighted.reduce((a, b) => (b.weight > a.weight ? b : a))

  const setScore = (key, score) => setBuckets((bs) => bs.map((b) => (b.key === key ? { ...b, score } : b)))

  return (
    <div className="playground">
      <div className="pg-controls">
        <div className="pg-controls-head">
          <h3>Rate your conviction</h3>
          <button className="pg-reset" onClick={() => setBuckets(DEFAULTS)}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
        {buckets.map((b) => (
          <label key={b.key} className="pg-slider">
            <span className="pg-slider-top">
              <span className="pg-swatch" style={{ background: b.color }} />
              <span className="pg-slider-label">{b.label}</span>
              <span className="pg-slider-val">{b.score}/10</span>
            </span>
            <input
              type="range"
              min="0"
              max="10"
              value={b.score}
              onChange={(e) => setScore(b.key, Number(e.target.value))}
              style={{ '--fill': `${b.score * 10}%`, '--thumb': b.color }}
            />
          </label>
        ))}
      </div>

      <div className="pg-output">
        <span className="pg-output-kicker">Resulting allocation</span>
        <div className="pg-stack" role="img" aria-label="Allocation by bucket">
          {segments.map((s) =>
            s.weight > 0 ? (
              <motion.div
                key={s.key}
                className={`pg-seg ${hover && hover !== s.key ? 'is-dim' : ''}`}
                style={{ background: s.color }}
                animate={{ flexGrow: s.weight }}
                transition={{ type: 'spring', stiffness: 140, damping: 22 }}
                onMouseEnter={() => setHover(s.key)}
                onMouseLeave={() => setHover(null)}
              >
                {hover === s.key && (
                  <span className="pg-tip">
                    {s.label}: <strong>{s.weight}%</strong>
                  </span>
                )}
              </motion.div>
            ) : null,
          )}
        </div>

        <ul className="pg-legend">
          {segments.map((s) => (
            <li
              key={s.key}
              className={hover && hover !== s.key ? 'is-dim' : ''}
              onMouseEnter={() => setHover(s.key)}
              onMouseLeave={() => setHover(null)}
            >
              <span className="pg-swatch" style={{ background: s.color }} />
              <span>{s.label}</span>
              <strong>{s.weight}%</strong>
            </li>
          ))}
        </ul>

        <div className="pg-lesson">
          <strong>The lesson:</strong>{' '}
          {top.weight > 40
            ? `${top.label} is ${top.weight}% of the portfolio — conviction is great, but concentration this high means one bad call hurts. We'll show you how we cap position sizes.`
            : 'Higher conviction earns a bigger weight, and a cash buffer keeps you ready for opportunities. In the membership, we size real positions this way — live.'}
        </div>
      </div>
    </div>
  )
}
