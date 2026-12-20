import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Arrow from '../components/Arrow'
import { LogoMark, Tick } from '../components/Logo'
import { CONTACT_EMAIL, formatINR } from '../data/site'
import { api } from '../lib/api'

// Where members land after paying. The server confirms the payment with the provider before saying "paid".
const POLL_MS = 2500
const MAX_POLLS = 12

export default function JoinStatus() {
  const [params] = useSearchParams()
  const orderId = params.get('order_id') || ''
  const [order, setOrder] = useState(null)
  const [error, setError] = useState(orderId ? '' : 'missing')
  const [polls, setPolls] = useState(0)

  useEffect(() => {
    if (!orderId) return
    let stop = false
    let timer
    const check = async (n) => {
      try {
        const o = await api(`/orders/${encodeURIComponent(orderId)}`)
        if (stop) return
        setOrder(o)
        setPolls(n)
        if (o.status === 'pending' && n < MAX_POLLS) timer = setTimeout(() => check(n + 1), POLL_MS)
      } catch (err) {
        if (!stop) setError(err.status === 404 ? 'missing' : 'network')
      }
    }
    check(1)
    return () => {
      stop = true
      clearTimeout(timer)
    }
  }, [orderId])

  let view
  if (error === 'missing') {
    view = (
      <>
        <h1 className="status-title">
          We could not find <em>that order.</em>
        </h1>
        <p className="status-text">
          If you have paid, write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with your payment
          reference and we will sort it out.
        </p>
        <Link to="/join" className="btn btn-ink">
          Back to enrolment <Arrow />
        </Link>
      </>
    )
  } else if (error === 'network') {
    view = (
      <>
        <h1 className="status-title">
          Checking <em>your payment.</em>
        </h1>
        <p className="status-text">We could not reach the server just now. Refresh this page in a moment.</p>
      </>
    )
  } else if (!order || order.status === 'pending' || order.status === 'created') {
    const waitedOut = polls >= MAX_POLLS
    view = (
      <>
        <span className="status-spinner" aria-hidden="true" />
        <h1 className="status-title">
          Confirming <em>your payment.</em>
        </h1>
        <p className="status-text" role="status">
          {waitedOut
            ? 'Your bank is taking a little longer than usual. You will get an email as soon as it confirms. You can safely close this page.'
            : 'This usually takes a few seconds. Please keep this page open.'}
        </p>
        {waitedOut && <p className="status-ref">Order {order?.orderId || orderId}</p>}
      </>
    )
  } else if (order.status === 'paid') {
    view = (
      <>
        <span className="status-seal" aria-hidden="true">
          <Tick />
        </span>
        <h1 className="status-title">
          Welcome in, <em>{order.firstName}.</em>
        </h1>
        <p className="status-text">
          Your payment of <strong>{formatINR(order.amount)}</strong> is confirmed and your seat in the next batch is
          reserved. A receipt is on its way to {order.email}.
        </p>
        <dl className="status-facts">
          <div>
            <dt>Order</dt>
            <dd className="num">{order.orderId}</dd>
          </div>
          <div>
            <dt>Next</dt>
            <dd>We reach out within 24 hours with your onboarding details.</dd>
          </div>
        </dl>
        <Link to="/" className="btn btn-ink">
          Back to INVESCOM <Arrow />
        </Link>
      </>
    )
  } else {
    view = (
      <>
        <h1 className="status-title">
          The payment did <em>not go through.</em>
        </h1>
        <p className="status-text">
          If any amount was debited, banks usually reverse it on their own within a few working days. You can try again, or write to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> if it keeps happening.
        </p>
        <Link to="/join" className="btn btn-ink">
          Try again <Arrow />
        </Link>
      </>
    )
  }

  return (
    <section className="status dotted">
      <div className="wrap">
        <div className="status-card">
          <LogoMark size={380} className="status-watermark" />
          {view}
        </div>
      </div>
    </section>
  )
}
