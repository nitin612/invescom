import { Router } from 'express'
import { config } from '../config.js'
import { validateEnrolment } from '../../shared/validation.js'
import { fail, handle, rateLimit, validationFailed } from '../lib/http.js'
import { createOrder, markPaid, publicOrder, refreshOrder } from '../lib/orders.js'
import { orders } from '../lib/store.js'
import { sdkMode } from '../lib/cashfree.js'

const router = Router()
const ORDER_ID = /^INV-\d{8}-[A-Z0-9]{6}$/

// POST /api/orders: validate the enrolment form and start a payment.
router.post(
  '/',
  rateLimit({ windowMs: 15 * 60 * 1000, max: 10 }),
  handle(async (req, res) => {
    const { value, errors } = validateEnrolment(req.body)
    if (Object.keys(errors).length) return validationFailed(res, errors)

    const provider = config.payments.provider
    if (provider === 'none') {
      return fail(res, 503, 'payments_unavailable', 'Online payment is not open yet.')
    }

    const { consent, ...customer } = value
    const order = await createOrder({ ...customer, consentAt: consent ? new Date().toISOString() : null })

    if (provider === 'cashfree') {
      return res.status(201).json({
        orderId: order.id,
        provider,
        paymentSessionId: order.payment.paymentSessionId,
        mode: sdkMode(),
      })
    }
    return res.status(201).json({ orderId: order.id, provider })
  }),
)

// GET /api/orders/:id: current status, checked with the payment provider when still pending.
router.get(
  '/:id',
  rateLimit({ windowMs: 60 * 1000, max: 40 }),
  handle(async (req, res) => {
    if (!ORDER_ID.test(req.params.id)) return fail(res, 404, 'not_found', 'We could not find that order.')
    const order = await refreshOrder(req.params.id)
    if (!order) return fail(res, 404, 'not_found', 'We could not find that order.')
    res.json(publicOrder(order))
  }),
)

// POST /api/orders/:id/mock-pay: local testing only (PAYMENT_PROVIDER=mock). Never active in production.
router.post(
  '/:id/mock-pay',
  handle(async (req, res) => {
    if (config.payments.provider !== 'mock') return fail(res, 404, 'not_found', 'Not available.')
    const order = await orders.get(req.params.id)
    if (!order || order.provider !== 'mock') return fail(res, 404, 'not_found', 'We could not find that order.')
    const paid = await markPaid(order.id, { reference: `MOCK-${Date.now()}` })
    res.json(publicOrder(paid))
  }),
)

export default router
