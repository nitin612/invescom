import { Router, raw } from 'express'
import { config } from '../config.js'
import { verifyWebhook } from '../lib/cashfree.js'
import { refreshOrder } from '../lib/orders.js'
import { handle } from '../lib/http.js'

const router = Router()

// POST /api/payments/cashfree/webhook
// Needs the raw body for the signature check, so this router is mounted before express.json().
router.post(
  '/cashfree/webhook',
  raw({ type: '*/*', limit: '100kb' }),
  handle(async (req, res) => {
    if (config.payments.provider !== 'cashfree') return res.status(404).end()

    const rawBody = req.body instanceof Buffer ? req.body.toString('utf8') : ''
    const ok = verifyWebhook(rawBody, req.get('x-webhook-timestamp'), req.get('x-webhook-signature'))
    if (!ok) {
      console.warn('[webhook] rejected: bad Cashfree signature')
      return res.status(401).json({ error: 'invalid_signature' })
    }

    let event
    try {
      event = JSON.parse(rawBody)
    } catch {
      return res.status(400).json({ error: 'invalid_json' })
    }

    const orderId = event?.data?.order?.order_id
    const paymentStatus = event?.data?.payment?.payment_status
    console.log(`[webhook] ${event?.type || 'event'} for ${orderId}: ${paymentStatus}`)

    // Whatever the event says, confirm with Cashfree's Get Order API before acting on it.
    if (orderId && paymentStatus === 'SUCCESS') await refreshOrder(orderId)

    res.json({ ok: true })
  }),
)

export default router
