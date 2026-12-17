import { MessageCircle } from 'lucide-react'
import { FaqList } from '../components/blocks'
import { ButtonLink, PageHeader, Reveal } from '../components/ui'

export default function Faqs() {
  return (
    <>
      <PageHeader
        eyebrow="FAQs"
        title="Have a question?"
        sub="Everything you need to know about the INVESCOM membership."
      />
      <section className="section">
        <div className="container faq-page">
          <FaqList />
          <Reveal className="faq-aside">
            <span className="bento-icon">
              <MessageCircle size={22} />
            </span>
            <h3>Still unsure?</h3>
            <p>Send us your question and we'll get back to you personally.</p>
            <ButtonLink to="/contact" variant="primary" arrow>
              Ask us directly
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  )
}
