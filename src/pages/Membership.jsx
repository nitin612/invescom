import { Check, FileText, GraduationCap, LayoutDashboard, MessagesSquare, Minus, PieChart } from 'lucide-react'
import { FaqList, PricingCard } from '../components/blocks'
import { PageHeader, Reveal, SectionHeading } from '../components/ui'
import { COMPARISON, FAQS, OFFERINGS } from '../data/site'

const ICONS = { PieChart, GraduationCap, LayoutDashboard, MessagesSquare, FileText }

function Cell({ value }) {
  if (value === true)
    return (
      <span className="cmp-yes" aria-label="Yes">
        <Check size={16} strokeWidth={3} />
      </span>
    )
  if (value === false)
    return (
      <span className="cmp-no" aria-label="No">
        <Minus size={16} strokeWidth={3} />
      </span>
    )
  return <span className="cmp-text">{value}</span>
}

export default function Membership() {
  return (
    <>
      <PageHeader
        eyebrow="Offering"
        title="One membership. Everything included."
        sub="No tiers, no upsells. Join the batch and get the full INVESCOM experience."
      />

      <section className="section" id="join">
        <div className="container membership-grid">
          <div>
            <SectionHeading align="left" eyebrow="What you get" title="Built to make you independent" />
            <div className="offer-stack">
              {OFFERINGS.map((o, i) => {
                const Icon = ICONS[o.icon]
                return (
                  <Reveal key={o.title} delay={i * 0.06} className="offer-row">
                    <span className="bento-icon">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3>{o.title}</h3>
                      <p>{o.text}</p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
          <Reveal delay={0.15} className="pricing-sticky">
            <PricingCard />
          </Reveal>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHeading eyebrow="Compare" title="INVESCOM vs a typical course" />
          <Reveal className="cmp">
            <div className="cmp-row cmp-head">
              <span />
              <span className="cmp-us-head">INVESCOM</span>
              <span>Typical course</span>
            </div>
            {COMPARISON.map((r) => (
              <div key={r.feature} className="cmp-row">
                <span className="cmp-feature">{r.feature}</span>
                <span className="cmp-us">
                  <Cell value={r.us} />
                </span>
                <span>
                  <Cell value={r.them} />
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container faq-narrow">
          <SectionHeading eyebrow="Before you join" title="Common questions" />
          <FaqList items={FAQS.slice(0, 5)} />
        </div>
      </section>
    </>
  )
}
