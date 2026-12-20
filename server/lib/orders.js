// Order lifecycle: create, confirm payment, and send the purchase emails exactly once.

import crypto from 'node:crypto'
import { config } from '../config.js'
import { orders } from './store.js'
import * as cashfree from './cashfree.js'
import { sendMail } from './mailer.js'
import { purchaseAdmin, purchaseCustomer } from './emails.js'

// INV-20261220-7F3K9Q: readable on a receipt, hard to guess, and valid as a Cashfree order_id.
export function newOrderId() {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  const r = crypto.randomBytes(5).toString('base64url').replace(/[-_]/g, '').toUpperCase().slice(0, 6)
  return `INV-${d}-${r}`
}

export async function createOrder(customer) {
  const order = await orders.insert(newOrderId(), {
    status: 'created', // created | pending | paid | failed
    provider: config.payments.provider,
    amount: config.price.amount,
    currency: config.price.currency,
    customer,
    emails: {},
  })

  if (order.provider === 'cashfree') {
    try {
      const cf = await cashfree.createOrder(order)
      return orders.update(order.id, () => ({ status: 'pending', payment: { cfOrderId: cf.cfOrderId, paymentSessionId: cf.paymentSessionId } }))
    } catch (err) {
      await orders.update(order.id, () => ({ status: 'failed', error: err.message }))
      throw err
    }
  }

  return orders.update(order.id, () => ({ status: 'pending' }))
}

// Marks an order paid (once) and then makes sure both emails have gone out.
export async function markPaid(orderId, payment = {}) {
  const order = await orders.update(orderId, (o) =>
    o.status === 'paid' ? null : { status: 'paid', paidAt: new Date().toISOString(), payment: { ...o.payment, ...payment } },
  )
  if (order) await sendPurchaseEmails(orderId)
  return orders.get(orderId)
}

// Each email is recorded once sent, so retries (webhook plus status checks) never send twice.
// A failed email is left unrecorded and is retried on the next call.
export async function sendPurchaseEmails(orderId) {
  for (const [key, build] of [
    ['customer', purchaseCustomer],
    ['admin', purchaseAdmin],
  ]) {
    let claimed = false
    await orders.update(orderId, (o) => {
      const mark = o.emails?.[key]
      // A 'sending:' mark older than 10 minutes means a previous attempt died midway, so try again.
      const stale = typeof mark === 'string' && mark.startsWith('sending:') && Date.now() - Number(mark.slice(8)) > 600000
      if (o.status !== 'paid' || (mark && !stale)) return null
      claimed = true
      return { emails: { ...o.emails, [key]: `sending:${Date.now()}` } }
    })
    if (!claimed) continue
    const order = await orders.get(orderId)
    try {
      const sent = await sendMail(build(order))
      await orders.update(orderId, (o) => ({ emails: { ...o.emails, [key]: new Date().toISOString() }, [`mail_${key}`]: sent.id }))
    } catch (err) {
      console.error(`[mail] ${key} email for ${orderId} failed:`, err.message)
      await orders.update(orderId, (o) => {
        const emails = { ...o.emails }
        delete emails[key]
        return { emails, mailError: err.message }
      })
    }
  }
}

// Asks the payment provider for the truth and updates our record. Safe to call repeatedly.
export async function refreshOrder(orderId) {
  const order = await orders.get(orderId)
  if (!order) return null

  if (order.status === 'paid') {
    const done = (k) => order.emails?.[k] && !String(order.emails[k]).startsWith('sending:')
    if (!done('customer') || !done('admin')) await sendPurchaseEmails(orderId)
    return orders.get(orderId)
  }

  if (order.provider === 'cashfree' && order.status === 'pending') {
    const cf = await cashfree.getOrder(orderId)
    if (cf.status === 'PAID') {
      if (cf.amount !== order.amount) {
        console.error(`[orders] ${orderId}: Cashfree amount ${cf.amount} does not match ${order.amount}`)
        return orders.update(orderId, () => ({ status: 'failed', error: 'amount_mismatch' }))
      }
      return markPaid(orderId, { reference: cf.cfOrderId })
    }
    if (cf.status === 'EXPIRED' || cf.status === 'TERMINATED') {
      return orders.update(orderId, () => ({ status: 'failed', error: cf.status.toLowerCase() }))
    }
  }
  return order
}

// What the browser is allowed to see about an order.
export function publicOrder(o) {
  return {
    orderId: o.id,
    status: o.status,
    amount: o.amount,
    currency: o.currency,
    firstName: o.customer.fullName.split(' ')[0],
    email: o.customer.email.replace(/^(.{2}).*(@.*)$/, '$1•••$2'),
    paidAt: o.paidAt || null,
  }
}
