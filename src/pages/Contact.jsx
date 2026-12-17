import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2, Mail } from 'lucide-react'
import { PageHeader, Reveal, YoutubeIcon } from '../components/ui'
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
        eyebrow={joining ? 'Join the next batch' : 'Contact'}
        title={joining ? "Let's get you started" : 'Talk to us'}
        sub={
          joining
            ? 'Leave your details and our team will reach out with next steps for the upcoming batch.'
            : 'Have a question about the membership, the model portfolio or anything else? Drop us a line.'
        }
      />
      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-info">
            <h3>Other ways to reach us</h3>
            <a href={`mailto:${CONTACT_EMAIL}`} className="contact-link">
              <span className="bento-icon">
                <Mail size={20} />
              </span>
              <span>
                <strong>Email</strong>
                {CONTACT_EMAIL}
              </span>
            </a>
            <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" className="contact-link">
              <span className="bento-icon">
                <YoutubeIcon size={20} />
              </span>
              <span>
                <strong>YouTube</strong>
                @teaminvescom
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.1} className="contact-form-wrap">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="ok"
                  className="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle2 size={48} />
                  <h3>Thank you!</h3>
                  <p>We've received your message and will get back to you soon.</p>
                  <button className="btn btn-outline" onClick={() => setSent(false)}>
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" className="contact-form" onSubmit={onSubmit} exit={{ opacity: 0 }}>
                  <div className="field-row">
                    <label className="field">
                      <span>Name</span>
                      <input name="name" required placeholder="Your full name" />
                    </label>
                    <label className="field">
                      <span>Phone</span>
                      <input name="phone" type="tel" placeholder="+91" />
                    </label>
                  </div>
                  <label className="field">
                    <span>Email</span>
                    <input name="email" type="email" required placeholder="you@example.com" />
                  </label>
                  <label className="field">
                    <span>Experience level</span>
                    <select name="level" defaultValue="">
                      <option value="" disabled>
                        Select one
                      </option>
                      <option>Complete beginner</option>
                      <option>Some experience</option>
                      <option>Experienced investor</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>{joining ? 'Anything we should know?' : 'Your question'}</span>
                    <textarea name="message" rows="5" required={!joining} placeholder="Type your message…" />
                  </label>
                  <button type="submit" className="btn btn-primary btn-block">
                    {joining ? 'Reserve my spot' : 'Send message'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </section>
    </>
  )
}
