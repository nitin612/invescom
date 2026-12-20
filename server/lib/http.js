// Small HTTP helpers: a per-IP rate limiter and consistent error responses.

export function rateLimit({ windowMs, max }) {
  const hits = new Map()
  setInterval(() => {
    const now = Date.now()
    for (const [ip, h] of hits) if (h.reset < now) hits.delete(ip)
  }, windowMs).unref()

  return (req, res, next) => {
    const now = Date.now()
    const ip = req.ip || 'unknown'
    let h = hits.get(ip)
    if (!h || h.reset < now) {
      h = { count: 0, reset: now + windowMs }
      hits.set(ip, h)
    }
    h.count += 1
    if (h.count > max) {
      res.set('Retry-After', String(Math.ceil((h.reset - now) / 1000)))
      return res.status(429).json({ error: 'rate_limited', message: 'Too many attempts. Please wait a few minutes and try again.' })
    }
    next()
  }
}

export const fail = (res, status, error, message, extra = {}) => res.status(status).json({ error, message, ...extra })

export const validationFailed = (res, errors) =>
  fail(res, 422, 'validation_failed', 'Please check the highlighted fields.', { errors })

// Wraps async route handlers so a thrown error reaches the error middleware.
export const handle = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)
