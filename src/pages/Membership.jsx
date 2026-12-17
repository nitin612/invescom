import { FaqList, PricingCard } from '../components/blocks'
import { PageHeader, SectionHeading } from '../components/ui'
import { FAQS, OFFERINGS } from '../data/site'

export default function Membership() {
  return (
    <>
      <PageHeader
        eyebrow="Offering"
        title="Membership"
        sub="A single membership that includes the model portfolio, the live course, the daily dashboard and weekly Q&A."
      />

      <section className="section" id="join">
        <div className="container split">
          <div>
            <SectionHeading eyebrow="What's included" title="What members receive" />
            <ul className="offer-list">
              {OFFERINGS.map((o) => (
                <li key={o.title}>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="sticky">
            <PricingCard />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <SectionHeading eyebrow="FAQs" title="Before you join" />
          <FaqList items={FAQS.slice(0, 5)} />
        </div>
      </section>
    </>
  )
}
