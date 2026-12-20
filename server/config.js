// All settings come from environment variables (see .env.example).

import { fileURLToPath } from 'node:url'

const env = process.env
const isProd = env.NODE_ENV === 'production'

const cashfreeReady = Boolean(env.CASHFREE_CLIENT_ID && env.CASHFREE_CLIENT_SECRET)

function paymentProvider() {
  const wanted = (env.PAYMENT_PROVIDER || '').toLowerCase()
  if (wanted === 'mock') return isProd ? 'none' : 'mock' // the test provider never runs in production
  if (wanted === 'cashfree' || (!wanted && cashfreeReady)) return cashfreeReady ? 'cashfree' : 'none'
  return 'none'
}

export const config = {
  isProd,
  port: Number(env.PORT) || 8787,
  // How many proxies sit in front of the app (Render, Railway, Nginx: 1). 0 when it faces the internet directly,
  // otherwise visitors could fake their IP address and slip past the rate limits.
  trustProxy: env.TRUST_PROXY === undefined ? (isProd ? 1 : 0) : Number(env.TRUST_PROXY) || 0,
  // Public address of the site, used for links in emails and the payment return page.
  appUrl: (env.APP_URL || 'http://localhost:5173').replace(/\/$/, ''),
  // Public HTTPS address of this API, used for the Cashfree webhook. Leave empty in local development.
  apiUrl: (env.PUBLIC_API_URL || '').replace(/\/$/, ''),

  price: {
    amount: 9999,
    renewal: 15000,
    currency: 'INR',
    label: 'INVESCOM Membership, first year (introductory)',
  },

  payments: {
    provider: paymentProvider(),
  },

  cashfree: {
    env: env.CASHFREE_ENV === 'production' ? 'production' : 'sandbox',
    clientId: env.CASHFREE_CLIENT_ID || '',
    clientSecret: env.CASHFREE_CLIENT_SECRET || '',
    apiVersion: env.CASHFREE_API_VERSION || '2025-01-01',
  },

  mail: {
    // With no SMTP_HOST, emails are written to server/data/outbox instead of being sent.
    host: env.SMTP_HOST || '',
    port: Number(env.SMTP_PORT) || 587,
    secure: env.SMTP_SECURE === 'true',
    user: env.SMTP_USER || '',
    pass: env.SMTP_PASS || '',
    from: env.MAIL_FROM || 'INVESCOM <hello@invescom.in>',
    replyTo: env.MAIL_REPLY_TO || 'hello@invescom.in',
    // Where new purchases and questions are reported. Comma separated for several people.
    admin: env.ADMIN_EMAIL || 'hello@invescom.in',
  },

  dataDir: env.DATA_DIR || fileURLToPath(new URL('./data/', import.meta.url)),
}
