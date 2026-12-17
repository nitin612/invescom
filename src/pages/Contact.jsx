import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '../components/ui'
import { CONTACT_EMAIL, YOUTUBE_URL } from '../data/site'

export default function Contact() {
  const [params] = useSearchParams()
  const joining = params.get('intent') === 'join'
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    // TODO: connect to a real backend / form service (Formspree, Google Sheets, email API)
    setSent(true)
  }

  return (
    <>
      <PageHeader
        eyebrow={joining ? 'Join' : 'Contact'}
        title={joining ? 'Join the next batch' : 'Contact us'}
        sub={
          joining
            ? 'Share your details and our team will contact you with the next steps.'
            : 'For questions about the membership or the model portfolio, send us a message.'
        }
      />
      <section className="section">
        <div className="container split">
          <div className="contact-info">
            <h3>Email</h3>
            <p>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
            <h3>YouTube</h3>
            <p>
              <a href={YOUTUBE_URL} target="_blank" rel="noreferrer">
                @teaminvescom
              </a>
            </p>
          </div>

          {sent ? (
            <div className="form-success">
              <h3>Thank you</h3>
              <p>We have received your message and will be in touch shortly.</p>
              <button className="btn btn-outline" onClick={() => setSent(false)}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit}>
              <div className="field-row">
                <label className="field">
                  <span>Name</span>
                  <input name="name" required />
                </label>
                <label className="field">
                  <span>Phone</span>
                  <input name="phone" type="tel" />
                </label>
              </div>
              <label className="field">
                <span>Email</span>
                <input name="email" type="email" required />
              </label>
              <label className="field">
                <span>Investing experience</span>
                <select name="level" defaultValue="">
                  <option value="" disabled>
                    Select
                  </option>
                  <option>Beginner</option>
                  <option>Some experience</option>
                  <option>Experienced</option>
                </select>
              </label>
              <label className="field">
                <span>{joining ? 'Message (optional)' : 'Message'}</span>
                <textarea name="message" rows="5" required={!joining} />
              </label>
              <button type="submit" className="btn btn-primary">
                {joining ? 'Submit' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
