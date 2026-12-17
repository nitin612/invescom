import { motion } from 'motion/react'
import { Activity, Lock } from 'lucide-react'

// Decorative "live portfolio" card for the hero. Buckets and weights are illustrative only.
const BUCKETS = [
  { label: 'Engineering', w: 26 },
  { label: 'Pharma', w: 22 },
  { label: 'Electricals', w: 20 },
  { label: 'Electronics', w: 17 },
  { label: 'Cash', w: 15 },
]

const LINE =
  'M0,150 C30,148 45,130 70,128 S110,140 135,118 S175,96 200,102 S245,80 270,70 S315,78 340,52 S385,30 420,22'

export default function HeroVisual() {
  return (
    <motion.div
      className="hero-visual"
      initial={{ opacity: 0, y: 40, rotate: 2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="hv-card">
        <div className="hv-head">
          <div>
            <span className="hv-kicker">Model Portfolio</span>
            <h3>Batch · Built Live</h3>
          </div>
          <span className="hv-live">
            <span className="pulse-dot" /> Live
          </span>
        </div>

        <svg className="hv-chart" viewBox="0 0 420 170" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="hvFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5fa8e8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#5fa8e8" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[40, 80, 120].map((y) => (
            <line key={y} x1="0" x2="420" y1={y} y2={y} className="hv-grid" />
          ))}
          <motion.path
            d={`${LINE} L420,170 L0,170 Z`}
            fill="url(#hvFill)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.6 }}
          />
          <motion.path
            d={LINE}
            className="hv-line"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.6, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="420"
            cy="22"
            r="5"
            className="hv-dot"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 2.5, type: 'spring' }}
          />
        </svg>

        <div className="hv-alloc">
          <div className="hv-alloc-head">
            <span>Allocation</span>
            <span className="hv-muted">Illustrative</span>
          </div>
          {BUCKETS.map((b, i) => (
            <div key={b.label} className="hv-row">
              <span className="hv-row-label">{b.label}</span>
              <div className="hv-bar">
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: `${b.w * 3}%` }}
                  transition={{ duration: 1, delay: 1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <span className="hv-row-val">{b.w}%</span>
            </div>
          ))}
        </div>
      </div>

      <motion.div
        className="hv-float hv-float-a"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <Activity size={18} />
        <div>
          <strong>New thesis shared</strong>
          <span>Why we're adding to Electricals</span>
        </div>
      </motion.div>

      <motion.div
        className="hv-float hv-float-b"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.2, duration: 0.6 }}
      >
        <Lock size={18} />
        <div>
          <strong>Members only</strong>
          <span>Weekly Q&A · Live</span>
        </div>
      </motion.div>
    </motion.div>
  )
}
