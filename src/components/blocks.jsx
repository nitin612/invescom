import { useState } from 'react'
import { FAQS, PRICE } from '../data/site'
import { ButtonLink } from './ui'

export function MentorCard({ mentor, detailed = false }) {
  return (
    <article className="mentor">
      <div className="mentor-photo" aria-label={`Photo of ${mentor.name}`}>
        <span>{mentor.initials}</span>
      </div>
      <h3>{mentor.name}</h3>
      <p className="mentor-meta">
        {mentor.role} · {mentor.credential}
      </p>
      {detailed && <p className="mentor-bio">{mentor.bio}</p>}
    </article>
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
              <span className="faq-icon" aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && <p className="faq-a">{f.a}</p>}
          </div>
        )
      })}
    </div>
  )
}

const INCLUDED = [
  'Model portfolio built from scratch',
  'Live course for learners in the first month',
  'Exclusive daily dashboard',
  'Weekly live Q&A session',
]

export function PricingCard() {
  return (
    <div className="pricing">
      <p className="pricing-label">Introductory offer</p>
      <p className="pricing-price">
        ₹{PRICE.intro}
        <span> for the first year</span>
      </p>
      <p className="pricing-renewal">₹{PRICE.renewal} per year from the second year onwards</p>
      <ul className="pricing-list">
        {INCLUDED.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <ButtonLink to="/contact?intent=join" className="btn-block">
        Join Us Today
      </ButtonLink>
    </div>
  )
}
