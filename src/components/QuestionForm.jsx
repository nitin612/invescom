import { useState } from 'react'
import Arrow from './Arrow'
import { api } from '../lib/api'
import { validateEnquiry } from '../../shared/validation'

const EMPTY = { name: '', email: '', question: '', website: '' }

export default function QuestionForm({ title = true }) {
  const [data, setData] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle') // idle | sending | sent | failed
  const [message, setMessage] = useState('')

  const set = (k) => (e) => {
    setData((d) => ({ ...d, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const { errors: found } = validateEnquiry(data)
    setErrors(found)
    if (Object.keys(found).length) return
    setState('sending')
    try {
      await api('/enquiries', { method: 'POST', body: data })
      setState('sent')
      setData(EMPTY)
    } catch (err) {
      setErrors(err.errors)
      setMessage(err.message)
      setState('failed')
    }
  }

  if (state === 'sent') {
    return (
      <div className="question question-sent" role="status">
        <p className="question-title">
          Thank <em>you.</em>
        </p>
        <p className="question-sub">
          Your question is with us. We have sent a copy to your inbox and will reply by email, usually within a day.
        </p>
        <button type="button" className="link-under" onClick={() => setState('idle')}>
          Ask another question
        </button>
      </div>
    )
  }

  return (
    <form className="question" onSubmit={onSubmit} noValidate data-reveal>
      {title && (
        <>
          <h3 className="question-title">
            Have a <em>question?</em>
          </h3>
          <p className="question-sub">Ask us directly. We read every message.</p>
        </>
      )}
      <div className="question-grid">
        <label className={`field ${errors.name ? 'has-error' : ''}`}>
          <span>Your name</span>
          <input name="name" value={data.name} onChange={set('name')} autoComplete="name" />
          {errors.name && <small className="field-error">{errors.name}</small>}
        </label>
        <label className={`field ${errors.email ? 'has-error' : ''}`}>
          <span>Email</span>
          <input name="email" type="email" value={data.email} onChange={set('email')} autoComplete="email" />
          {errors.email && <small className="field-error">{errors.email}</small>}
        </label>
      </div>
      <label className={`field ${errors.question ? 'has-error' : ''}`}>
        <span>Your question</span>
        <textarea name="question" rows={3} value={data.question} onChange={set('question')} />
        {errors.question && <small className="field-error">{errors.question}</small>}
      </label>
      {/* Hidden from people; bots tend to fill it in, and the server then ignores the message. */}
      <label className="hp" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" value={data.website} onChange={set('website')} />
      </label>
      <button type="submit" className="btn btn-ink" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending' : 'Send question'} <Arrow />
      </button>
      {state === 'failed' && message && (
        <p className="field-error" role="alert">
          {message}
        </p>
      )}
    </form>
  )
}
