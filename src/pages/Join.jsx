import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogoMark, Tick } from '../components/Logo'
import { CONTACT_EMAIL, OFFERINGS, PRICE, formatINR } from '../data/site'
import { startPayment } from '../lib/payment'
import {
  ENROLMENT_STEPS,
  EXPERIENCE,
  HOLDS_STOCKS,
  SOURCES,
  normalisePhone,
  pick,
  validateEnrolment,
} from '../../shared/validation'

const validate = (step, d) => pick(validateEnrolment(d).errors, ENROLMENT_STEPS[step])
const stepOf = (errors) => ENROLMENT_STEPS.findIndex((fields) => fields.some((f) => errors[f]))

const STORAGE_KEY = 'invescom-enrolment'

const EMPTY = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  experience: '',
  investsNow: '',
  source: '',
  goal: '',
  consent: false,
}

const STEPS = ['About you', 'Your investing', 'Review and pay']

function loadSaved() {
  try {
    return { ...EMPTY, ...JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}') }
  } catch {
    return EMPTY
  }
}

function Field({ label, error, children, hint }) {
  return (
    <label className={`field ${error ? 'has-error' : ''}`}>
      <span>{label}</span>
      {children}
      {hint && !error && <small className="field-hint">{hint}</small>}
      {error && <small className="field-error">{error}</small>}
    </label>
  )
}

export default function Join() {
  const [data, setData] = useState(loadSaved)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({})
  const [paying, setPaying] = useState(false)
  const [result, setResult] = useState(null)
  const [payError, setPayError] = useState('')
  const headingRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }, [data])

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [step])

  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setData((d) => ({ ...d, [k]: v }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const next = (e) => {
    e.preventDefault()
    const found = validate(step, data)
    setErrors(found)
    if (Object.keys(found).length) return
    if (step < 2) {
      setStep(step + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    pay()
  }

  const pay = async () => {
    setPaying(true)
    setPayError('')
    setResult(null)
    try {
      const res = await startPayment({ ...data, phone: normalisePhone(data.phone) })
      if (res.status === 'paid') {
        sessionStorage.removeItem(STORAGE_KEY)
        navigate(`/join/status?order_id=${res.orderId}`)
      }
      // 'redirecting': Cashfree checkout takes over the page.
    } catch (err) {
      setPaying(false)
      if (err.code === 'payments_unavailable') {
        setResult('unavailable')
      } else if (err.code === 'validation_failed') {
        // The server found a problem the browser missed: jump to that step and show it.
        setErrors(err.errors)
        const s = stepOf(err.errors)
        if (s >= 0 && s !== step) setStep(s)
      } else {
        setPayError(err.message)
      }
    }
  }

  return (
    <section className="checkout">
      <div className="wrap checkout-grid">
        <div className="checkout-main">
          <p className="kicker">
            <Tick /> Enrolment
          </p>
          <h1 className="checkout-title" tabIndex={-1} ref={headingRef}>
            {step === 0 && (
              <>
                Let&rsquo;s get you <em>started.</em>
              </>
            )}
            {step === 1 && (
              <>
                Tell us how you <em>invest.</em>
              </>
            )}
            {step === 2 && (
              <>
                Check, then <em>pay.</em>
              </>
            )}
          </h1>

          <ol className="stepper" aria-label="Enrolment steps">
            {STEPS.map((s, i) => (
              <li key={s} className={i === step ? 'is-current' : i < step ? 'is-done' : ''} aria-current={i === step ? 'step' : undefined}>
                <span className="stepper-n num">{i < step ? <Tick /> : i + 1}</span>
                <span className="stepper-label">{s}</span>
              </li>
            ))}
          </ol>

          <form className="checkout-form" onSubmit={next} noValidate>
            {step === 0 && (
              <div className="form-grid">
                <Field label="Full name" error={errors.fullName}>
                  <input value={data.fullName} onChange={set('fullName')} autoComplete="name" />
                </Field>
                <Field label="Email" error={errors.email} hint="Your membership details are sent here.">
                  <input type="email" value={data.email} onChange={set('email')} autoComplete="email" />
                </Field>
                <Field label="Mobile number" error={errors.phone} hint="WhatsApp preferred, for batch updates.">
                  <span className="input-prefix">
                    <span aria-hidden="true">+91</span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={data.phone}
                      onChange={set('phone')}
                      autoComplete="tel-national"
                    />
                  </span>
                </Field>
                <Field label="City" error={errors.city}>
                  <input value={data.city} onChange={set('city')} autoComplete="address-level2" />
                </Field>
              </div>
            )}

            {step === 1 && (
              <div className="form-stack">
                <fieldset className={`choice-set ${errors.experience ? 'has-error' : ''}`}>
                  <legend>How long have you been investing?</legend>
                  <div className="choices">
                    {EXPERIENCE.map((o) => (
                      <label key={o.value} className="choice">
                        <input
                          type="radio"
                          name="experience"
                          value={o.value}
                          checked={data.experience === o.value}
                          onChange={set('experience')}
                        />
                        <span className="choice-body">
                          <span className="choice-label">{o.label}</span>
                          <span className="choice-hint">{o.hint}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.experience && <small className="field-error">{errors.experience}</small>}
                </fieldset>

                <fieldset className={`choice-set ${errors.investsNow ? 'has-error' : ''}`}>
                  <legend>Do you hold any stocks today?</legend>
                  <div className="choices choices-2">
                    {HOLDS_STOCKS.map((v) => (
                      <label key={v} className="choice choice-compact">
                        <input
                          type="radio"
                          name="investsNow"
                          value={v}
                          checked={data.investsNow === v}
                          onChange={set('investsNow')}
                        />
                        <span className="choice-body">
                          <span className="choice-label">{v}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.investsNow && <small className="field-error">{errors.investsNow}</small>}
                </fieldset>

                <div className="form-grid">
                  <Field label="How did you hear about us?" error={errors.source}>
                    <select value={data.source} onChange={set('source')}>
                      <option value="">Select</option>
                      {SOURCES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="What do you most want to learn? (optional)">
                  <textarea rows={3} value={data.goal} onChange={set('goal')} />
                </Field>
              </div>
            )}

            {step === 2 && (
              <div className="form-stack">
                <dl className="review">
                  <div>
                    <dt>Name</dt>
                    <dd>{data.fullName}</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>{data.email}</dd>
                  </div>
                  <div>
                    <dt>Mobile</dt>
                    <dd>+91 {normalisePhone(data.phone)}</dd>
                  </div>
                  <div>
                    <dt>City</dt>
                    <dd>{data.city}</dd>
                  </div>
                  <div>
                    <dt>Experience</dt>
                    <dd>{EXPERIENCE.find((o) => o.value === data.experience)?.label}</dd>
                  </div>
                  <div>
                    <dt>Holds stocks</dt>
                    <dd>{data.investsNow}</dd>
                  </div>
                </dl>
                <button type="button" className="link-under review-edit" onClick={() => setStep(0)}>
                  Edit details
                </button>

                <label className={`consent ${errors.consent ? 'has-error' : ''}`}>
                  <input type="checkbox" checked={data.consent} onChange={set('consent')} />
                  <span>
                    I understand INVESCOM is an educational membership. The model portfolio is shared for learning and
                    is not investment advice.
                  </span>
                </label>
                {errors.consent && <small className="field-error">{errors.consent}</small>}

                {payError && (
                  <p className="field-error" role="alert">
                    {payError}
                  </p>
                )}

                {result === 'unavailable' && (
                  <div className="notice" role="status">
                    <p className="notice-title">Online payment opens soon.</p>
                    <p>
                      We are connecting our payment partner. Your details stay filled in while this tab is open. For now, write to{' '}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="link-under">
                        {CONTACT_EMAIL}
                      </a>{' '}
                      to reserve your seat.
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="form-actions">
              {step > 0 && (
                <button type="button" className="btn btn-ghost" onClick={() => setStep(step - 1)}>
                  Back
                </button>
              )}
              <button type="submit" className="btn btn-ink btn-lg" disabled={paying}>
                {step < 2 ? 'Continue' : paying ? 'Opening payment' : `Pay ${formatINR(PRICE.intro)}`}
              </button>
            </div>
          </form>
        </div>

        <aside className="summary" aria-label="Order summary">
          <div className="summary-card">
            <LogoMark size={260} className="summary-watermark" />
            <p className="summary-kicker">Your membership</p>
            <p className="summary-title">
              INVESCOM <em>Membership</em>
            </p>
            <ul className="summary-list">
              {OFFERINGS.map((o) => (
                <li key={o.title}>
                  <Tick /> {o.title}
                </li>
              ))}
            </ul>
            <dl className="summary-lines">
              <div>
                <dt>Until 15th January</dt>
                <dd className="num">{formatINR(PRICE.intro)}</dd>
              </div>
              <div>
                <dt>From 15th January &amp; renewals</dt>
                <dd className="num">{formatINR(PRICE.renewal)} / year</dd>
              </div>
            </dl>
            <div className="summary-total">
              <span>Due today</span>
              <span className="num">{formatINR(PRICE.intro)}</span>
            </div>
            <p className="summary-note">All prices in Indian rupees.</p>
          </div>
          <p className="summary-help">
            Questions first? <Link to="/#faqs">Read the FAQs</Link> or write to{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </aside>
      </div>
    </section>
  )
}
