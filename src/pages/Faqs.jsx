import { FaqList } from '../components/blocks'
import { ButtonLink, PageHeader } from '../components/ui'

export default function Faqs() {
  return (
    <>
      <PageHeader eyebrow="FAQs" title="Have a question?" sub="Answers to common questions about the INVESCOM membership." />
      <section className="section">
        <div className="container split">
          <aside className="side-box">
            <h3>Still have a question?</h3>
            <p>Send us a message and we will get back to you.</p>
            <ButtonLink to="/contact">Contact us</ButtonLink>
          </aside>
          <FaqList />
        </div>
      </section>
    </>
  )
}
