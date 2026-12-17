import { LogoMark } from './Logo'
import { ButtonLink, Reveal } from './ui'
import { PRICE } from '../data/site'

export default function CtaBand() {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="cta-band">
          <LogoMark size={340} className="cta-watermark" />
          <div className="cta-content">
            <span className="eyebrow">Next batch is forming</span>
            <h2>
              Stop following tips.
              <br />
              <em>Start building conviction.</em>
            </h2>
            <p>
              Join at the introductory price of <strong>₹{PRICE.intro}</strong> and watch a portfolio come to life
              from day one.
            </p>
            <div className="cta-actions">
              <ButtonLink to="/membership#join" variant="light" arrow>
                Join Us Today
              </ButtonLink>
              <ButtonLink to="/faqs" variant="ghost-light">
                Have a question?
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
