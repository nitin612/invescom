// Cashfree Payment Gateway client (PG API, orders and webhooks).
// Docs: https://www.cashfree.com/docs/api-reference/payments/latest/orders/create-order
//
// Flow:
//  1. Server creates an order here and gets a payment_session_id.
//  2. The browser opens Cashfree checkout with that session id (JS SDK v3).
//  3. Cashfree sends the shopper back to return_url and also calls our webhook.
//  4. We never trust either alone: we fetch the order from Cashfree and only treat order_status PAID as paid.

import crypto from 'node:crypto'
import { config } from '../config.js'

const BASE = {
  sandbox: 'https://sandbox.cashfree.com/pg',
  production: 'https://api.cashfree.com/pg',
}

export class CashfreeError extends Error {
  constructor(message, { status, code, body } = {}) {
    super(message)
    this.status = status
    this.code = code
    this.body = body
  }
}

async function call(method, path, body) {
  const cf = config.cashfree
  const res = await fetch(`${BASE[cf.env]}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'x-client-id': cf.clientId,
      'x-client-secret': cf.clientSecret,
      'x-api-version': cf.apiVersion,
      'x-request-id': crypto.randomUUID(),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(15000),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new CashfreeError(data.message || `Cashfree request failed (${res.status})`, {
      status: res.status,
      code: data.code,
      body: data,
    })
  }
  return data
}

// Cashfree allows 3 to 50 alphanumeric characters for customer_id.
const customerId = (email) => `c${crypto.createHash('sha256').update(email).digest('hex').slice(0, 24)}`

export async function createOrder(order) {
  const c = order.customer
  const returnUrl = `${config.appUrl}/join/status?order_id=${encodeURIComponent(order.id)}`
  const meta = { return_url: returnUrl }
  // Cashfree only accepts an https notify_url, so the webhook is only set when PUBLIC_API_URL is https.
  if (config.apiUrl.startsWith('https://')) meta.notify_url = `${config.apiUrl}/api/payments/cashfree/webhook`

  const data = await call('POST', '/orders', {
    order_id: order.id,
    order_amount: order.amount,
    order_currency: order.currency,
    order_note: config.price.label,
    customer_details: {
      customer_id: customerId(c.email),
      customer_name: c.fullName,
      customer_email: c.email,
      customer_phone: c.phone,
    },
    order_meta: meta,
  })

  return {
    cfOrderId: data.cf_order_id,
    paymentSessionId: data.payment_session_id,
    status: data.order_status,
    expiresAt: data.order_expiry_time,
  }
}

// Returns { status: 'ACTIVE' | 'PAID' | 'EXPIRED' | 'TERMINATED' | 'TERMINATION_REQUESTED', amount, cfOrderId }
export async function getOrder(orderId) {
  const data = await call('GET', `/orders/${encodeURIComponent(orderId)}`)
  return {
    status: data.order_status,
    amount: Number(data.order_amount),
    currency: data.order_currency,
    cfOrderId: data.cf_order_id,
  }
}

// Webhook signature: base64(HMAC-SHA256(timestamp + rawBody, client secret)), sent in x-webhook-signature.
export function verifyWebhook(rawBody, timestamp, signature) {
  if (!rawBody || !timestamp || !signature) return false
  const expected = crypto
    .createHmac('sha256', config.cashfree.clientSecret)
    .update(String(timestamp) + rawBody)
    .digest('base64')
  const a = Buffer.from(expected)
  const b = Buffer.from(String(signature))
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

export const sdkMode = () => config.cashfree.env
