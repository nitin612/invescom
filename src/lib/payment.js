// Starts a payment for the join page.
//
// 1. POST /api/orders validates the details on the server and creates the order.
// 2. Cashfree: open Cashfree checkout with the payment session id from the server.
//    Cashfree sends the member back to /join/status?order_id=..., which asks the server for the result.
// 3. Mock (local testing only): the server marks the order paid straight away and the status page opens.

import { api } from './api'

const SDK_URL = 'https://sdk.cashfree.com/js/v3/cashfree.js'
let sdkPromise

function loadCashfree() {
  if (window.Cashfree) return Promise.resolve(window.Cashfree)
  sdkPromise ||= new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = SDK_URL
    s.async = true
    s.onload = () => (window.Cashfree ? resolve(window.Cashfree) : reject(new Error('Cashfree did not load')))
    s.onerror = () => {
      sdkPromise = null
      reject(new Error('Cashfree did not load'))
    }
    document.head.appendChild(s)
  })
  return sdkPromise
}

// Resolves to { status: 'redirecting' } or { status: 'paid', orderId }. Throws ApiError on failure.
export async function startPayment(enrolment) {
  const order = await api('/orders', { method: 'POST', body: enrolment })

  if (order.provider === 'cashfree') {
    const Cashfree = await loadCashfree()
    const cashfree = Cashfree({ mode: order.mode })
    await cashfree.checkout({ paymentSessionId: order.paymentSessionId, redirectTarget: '_self' })
    return { status: 'redirecting', orderId: order.orderId }
  }

  if (order.provider === 'mock') {
    await api(`/orders/${order.orderId}/mock-pay`, { method: 'POST' })
    return { status: 'paid', orderId: order.orderId }
  }

  throw new Error('Unknown payment provider')
}
