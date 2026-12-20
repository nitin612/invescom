import crypto from 'node:crypto'
import { Router } from 'express'
import { validateEnquiry } from '../../shared/validation.js'
import { handle, rateLimit, validationFailed } from '../lib/http.js'
import { enquiries } from '../lib/store.js'
import { sendMail } from '../lib/mailer.js'
import { enquiryAdmin, enquiryCustomer } from '../lib/emails.js'

const router = Router()

// POST /api/enquiries: the "Have a question?" form.
router.post(
  '/',
  rateLimit({ windowMs: 15 * 60 * 1000, max: 5 }),
  handle(async (req, res) => {
    // Honeypot: people never see the "website" field, so anything in it is a bot. Pretend it worked.
    if (req.body?.website) return res.status(201).json({ ok: true })

    const { value, errors } = validateEnquiry(req.body)
    if (Object.keys(errors).length) return validationFailed(res, errors)

    const enquiry = await enquiries.insert(`Q-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`, value)

    // The team must get the question. The acknowledgement to the sender is a courtesy.
    await sendMail(enquiryAdmin(enquiry))
    sendMail(enquiryCustomer(enquiry)).catch((err) => console.error('[mail] enquiry acknowledgement failed:', err.message))

    res.status(201).json({ ok: true })
  }),
)

export default router
