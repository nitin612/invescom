import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Plus } from 'lucide-react'
import { FAQS, PRICE } from '../data/site'
import { ButtonLink } from './ui'

export function MentorCard({ mentor, detailed = false }) {
  return (
    <div className={`mentor-card ${detailed ? 'is-detailed' : ''}`}>
      <div className="mentor-portrait">
        <span className="mentor-initials">{mentor.initials}</span>
        <span className="mentor-cred">{mentor.credential}</span>
      </div>
      <div className="mentor-body">
        <h3>{mentor.name}</h3>
        <p className="mentor-role">{mentor.role}</p>
        {detailed && <p className="mentor-bio">{mentor.bio}</p>}
        <ul className="mentor-focus">
          {mentor.focus.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function FaqList({ items = FAQS }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq-list">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q} className={`faq ${isOpen ? 'is-open' : ''}`}>
            <button className="faq-q" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
              <span>{f.q}</span>
              <span className="faq-icon">
                <Plus size={18} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  className="faq-a"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p>{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

const INCLUDED = [
  'Model portfolio built live from scratch',
  'Live course for learners in month 1',
  'Exclusive daily market dashboard',
  'Weekly live Q&A sessions',
  'Full thesis & update access',
  'Batch community of investors',
]

export function PricingCard() {
  return (
    <div className="pricing-card">
      <div className="pricing-ribbon">Introductory Offer</div>
      <h3>INVESCOM Membership</h3>
      <p className="pricing-sub">Everything you need to become an independent investor.</p>
      <div className="pricing-price">
        <span className="pricing-currency">₹</span>
        <span className="pricing-amount">{PRICE.intro}</span>
        <span className="pricing-period">/ first year</span>
      </div>
      <p className="pricing-renewal">
        Then <strong>₹{PRICE.renewal}/year</strong> from the 2nd year onwards
      </p>
      <ul className="pricing-list">
        {INCLUDED.map((item) => (
          <li key={item}>
            <span className="pricing-check">
              <Check size={14} strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>
      <ButtonLink to="/contact?intent=join" variant="primary" arrow className="btn btn-primary btn-block">
        Join Us Today
      </ButtonLink>
      <p className="pricing-fine">Secure your spot in the next batch</p>
    </div>
  )
}
