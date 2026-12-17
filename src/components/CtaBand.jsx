import { ButtonLink } from './ui'
import { PRICE } from '../data/site'

export default function CtaBand() {
  return (
    <section className="cta">
      <div className="container cta-inner">
        <div>
          <h2>Join us today</h2>
          <p>
            Introductory membership at ₹{PRICE.intro} for the first year, then ₹{PRICE.renewal} per year.
          </p>
        </div>
        <div className="cta-actions">
          <ButtonLink to="/contact?intent=join" variant="light">
            Join the next batch
          </ButtonLink>
          <ButtonLink to="/faqs" variant="outline-light">
            Have a question?
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
