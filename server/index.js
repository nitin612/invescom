// INVESCOM API server.
// Development: `npm run dev:all` runs this on :8787 next to Vite, which forwards /api here.
// Production:  `npm run build && npm start` serves the built site and the API from one process.

import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import { config } from './config.js'
import { mailMode } from './lib/mailer.js'
import { fail } from './lib/http.js'
import ordersRouter from './routes/orders.js'
import enquiriesRouter from './routes/enquiries.js'
import webhooksRouter from './routes/webhooks.js'

const app = express()
app.disable('x-powered-by')
// Behind a proxy (Render, Railway, Nginx) this makes req.ip the visitor's address for rate limiting.
app.set('trust proxy', config.trustProxy)

// What the built site may load: its own files, the Cashfree checkout script, YouTube embeds and thumbnails.
const CSP = [
  "default-src 'self'",
  "script-src 'self' https://sdk.cashfree.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://i.ytimg.com",
  "font-src 'self' data:",
  "connect-src 'self' https://*.cashfree.com",
  "frame-src https://www.youtube-nocookie.com https://*.cashfree.com",
  "form-action 'self' https://*.cashfree.com",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
].join('; ')

app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(self "https://sdk.cashfree.com")',
    'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
    'Content-Security-Policy': CSP,
  })
  if (config.isProd && config.appUrl.startsWith('https://')) {
    res.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
  }
  next()
})

// Webhooks first: they need the raw, unparsed body.
app.use('/api/payments', webhooksRouter)

app.use('/api', express.json({ limit: '20kb' }))

app.get('/api/health', (req, res) => {
  res.json({ ok: true, payments: config.payments.provider, mail: mailMode() })
})

app.use('/api/orders', ordersRouter)
app.use('/api/enquiries', enquiriesRouter)

app.use('/api', (req, res) => fail(res, 404, 'not_found', 'Unknown endpoint.'))

// Serve the built site, with every non-API path falling back to index.html for the React router.
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist')
if (existsSync(dist)) {
  app.use(express.static(dist, { index: false, maxAge: '1h' }))
  app.use((req, res, next) => {
    if (!['GET', 'HEAD'].includes(req.method) || req.path.startsWith('/api')) return next()
    res.sendFile(path.join(dist, 'index.html'))
  })
}

// Errors: bad JSON gets a 400, everything else a logged 500 without internal details.
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err)
  if (err.type === 'entity.parse.failed') return fail(res, 400, 'bad_json', 'The request was not valid JSON.')
  if (err.type === 'entity.too.large') return fail(res, 413, 'too_large', 'The request was too large.')
  if (err.name === 'CashfreeError') {
    console.error('[cashfree]', err.status, err.code, err.message)
    return fail(res, 502, 'payment_provider_error', 'We could not start the payment. Please try again in a minute.')
  }
  console.error('[server]', err)
  fail(res, 500, 'server_error', 'Something went wrong on our side. Please try again.')
})

app.listen(config.port, () => {
  console.log(`[server] INVESCOM API on http://localhost:${config.port}`)
  console.log(`[server] payments: ${config.payments.provider}, mail: ${mailMode()}, data: ${config.dataDir}`)
})
