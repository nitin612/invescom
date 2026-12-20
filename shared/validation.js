// Validation shared by the browser forms and the API server, so both apply exactly the same rules.
// Each validator returns { value, errors }: `value` is the cleaned data, `errors` maps field name to message.

// Plain addresses only: no commas, quotes or brackets that a mail client could read as a second recipient.
export const EMAIL_RE = /^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/

export const EXPERIENCE = [
  { value: 'new', label: 'Just starting out', hint: 'I have not invested in stocks yet' },
  { value: 'early', label: 'Under 3 years', hint: 'I invest, but without a clear process' },
  { value: 'seasoned', label: '3 years or more', hint: 'I want sharper research and sizing' },
]

export const HOLDS_STOCKS = ['Yes', 'Not yet']

export const SOURCES = ['YouTube', 'Instagram', 'A friend or colleague', 'Search', 'Other']

// Fields on each step of the join form, used to show only that step's errors.
export const ENROLMENT_STEPS = [
  ['fullName', 'email', 'phone', 'city'],
  ['experience', 'investsNow', 'source', 'goal'],
  ['consent'],
]

const str = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v))
const clean = (v, max) => str(v).replace(/\s+/g, ' ').trim().slice(0, max)
const cleanText = (v, max) => str(v).replace(/\r\n/g, '\n').trim().slice(0, max)

export function normalisePhone(p) {
  return str(p)
    .replace(/[\s\-().]/g, '')
    .replace(/^(\+91|0091|91(?=\d{10}$)|0)/, '')
}

export function validateEnrolment(input = {}) {
  const value = {
    fullName: clean(input.fullName, 100),
    email: clean(input.email, 120).toLowerCase(),
    phone: normalisePhone(input.phone),
    city: clean(input.city, 80),
    experience: clean(input.experience, 20),
    investsNow: clean(input.investsNow, 20),
    source: clean(input.source, 60),
    goal: cleanText(input.goal, 1000),
    consent: input.consent === true || input.consent === 'true',
  }
  const errors = {}

  if (value.fullName.length < 2) errors.fullName = 'Enter your full name.'
  else if (!/^[\p{L}\p{M} .'-]+$/u.test(value.fullName)) errors.fullName = 'Use letters only in your name.'
  if (!EMAIL_RE.test(value.email)) errors.email = 'Enter a valid email address.'
  if (!/^[6-9]\d{9}$/.test(value.phone)) errors.phone = 'Enter a 10 digit Indian mobile number.'
  if (value.city.length < 2) errors.city = 'Enter your city.'
  if (!EXPERIENCE.some((o) => o.value === value.experience)) errors.experience = 'Choose the option closest to you.'
  if (!HOLDS_STOCKS.includes(value.investsNow)) errors.investsNow = 'Let us know either way.'
  if (!SOURCES.includes(value.source)) errors.source = 'Pick one.'
  if (!value.consent) errors.consent = 'Please confirm to continue.'

  return { value, errors }
}

export function validateEnquiry(input = {}) {
  const value = {
    name: clean(input.name, 100),
    email: clean(input.email, 120).toLowerCase(),
    question: cleanText(input.question, 2000),
  }
  const errors = {}
  if (value.name.length < 2) errors.name = 'Enter your name.'
  if (!EMAIL_RE.test(value.email)) errors.email = 'Enter a valid email address.'
  if (value.question.length < 10) errors.question = 'Tell us a little more, at least 10 characters.'
  return { value, errors }
}

export const pick = (errors, fields) =>
  Object.fromEntries(Object.entries(errors).filter(([k]) => fields.includes(k)))
