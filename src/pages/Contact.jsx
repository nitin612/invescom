import QuestionForm from '../components/QuestionForm'
import { LEGAL, WHATSAPP, YOUTUBE_URL } from '../data/site'

export default function Contact() {
  return (
    <section className="doc contact dotted">
      <div className="wrap contact-grid">
        <div>
          <p className="kicker">Contact us</p>
          <h1 className="doc-title">
            Talk to <em>us.</em>
          </h1>
          <p className="doc-intro">
            Questions about the membership, your batch or a payment? Write to us and one of us will reply, usually within
            a day.
          </p>

          <dl className="contact-list">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>
              </dd>
            </div>
            {LEGAL.phone && (
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={`tel:${LEGAL.phone.replace(/\s/g, '')}`}>{LEGAL.phone}</a>
                </dd>
              </div>
            )}
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={WHATSAPP.url} target="_blank" rel="noreferrer">
                  {WHATSAPP.display}
                </a>
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{LEGAL.supportHours}</dd>
            </div>
            {LEGAL.address && (
              <div>
                <dt>Address</dt>
                <dd>
                  {LEGAL.name}
                  <br />
                  {LEGAL.address}
                </dd>
              </div>
            )}
            <div>
              <dt>YouTube</dt>
              <dd>
                <a href={YOUTUBE_URL} target="_blank" rel="noreferrer">
                  @teaminvescom
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <QuestionForm />
      </div>
    </section>
  )
}
