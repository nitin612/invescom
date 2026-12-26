// Email templates. Table layout and inline styles so they render the same in Gmail, Outlook and Apple Mail.

import { config } from '../config.js'
import { EXPERIENCE } from '../../shared/validation.js'

const C = {
  blue: '#22507a',
  ink: '#0d1f30',
  text: '#26384a',
  muted: '#5d6a77',
  cream: '#f8f4ec',
  paper: '#fdfbf7',
  hair: '#e6dfd2',
}

const SERIF = "Georgia, 'Times New Roman', serif"
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif"

const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const firstName = (name) => String(name || '').split(' ')[0]

const dateIST = (iso) =>
  new Date(iso).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }) + ' IST'

function layout({ preheader, body }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>INVESCOM</title></head>
<body style="margin:0;padding:0;background:${C.cream};">
<span style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.cream};">
<tr><td align="center" style="padding:32px 16px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;">
    <tr><td style="padding:0 4px 20px;font-family:${SERIF};font-size:20px;letter-spacing:4px;color:${C.ink};">
      <span style="color:${C.blue};">&#10003;</span>&nbsp; INVESCOM
      <div style="font-family:${SANS};font-size:10px;letter-spacing:2.5px;color:${C.muted};margin-top:4px;">BECOME INDEPENDENT</div>
    </td></tr>
    <tr><td style="background:${C.paper};border:1px solid ${C.hair};border-radius:4px;padding:36px 32px;font-family:${SANS};font-size:15px;line-height:1.6;color:${C.text};">
      ${body}
    </td></tr>
    <tr><td style="padding:20px 4px;font-family:${SANS};font-size:12px;line-height:1.6;color:${C.muted};">
      INVESCOM is an educational membership. Nothing we share is investment advice or a recommendation to buy or sell any security.<br>
      Questions? Reply to this email or write to <a href="mailto:${esc(config.mail.replyTo)}" style="color:${C.blue};">${esc(config.mail.replyTo)}</a>.
    </td></tr>
  </table>
</td></tr></table></body></html>`
}

const h1 = (t) =>
  `<h1 style="margin:0 0 16px;font-family:${SERIF};font-weight:normal;font-size:30px;line-height:1.15;color:${C.ink};">${t}</h1>`

const p = (t) => `<p style="margin:0 0 16px;">${t}</p>`

function rows(pairs) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;border-collapse:collapse;">
${pairs
  .map(
    ([k, v]) => `<tr>
  <td style="padding:10px 0;border-top:1px solid ${C.hair};color:${C.muted};font-size:13px;width:42%;vertical-align:top;">${esc(k)}</td>
  <td style="padding:10px 0;border-top:1px solid ${C.hair};color:${C.ink};font-size:14px;vertical-align:top;">${v}</td>
</tr>`,
  )
  .join('')}
</table>`
}

function button(href, label) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;"><tr>
<td style="background:${C.ink};border-radius:3px;"><a href="${esc(href)}" style="display:inline-block;padding:14px 26px;font-family:${SANS};font-size:15px;font-weight:bold;color:${C.paper};text-decoration:none;">${esc(label)}</a></td>
</tr></table>`
}

// Purchase: sent to the member.
export function purchaseCustomer(order) {
  const c = order.customer
  const subject = `Welcome to INVESCOM, ${firstName(c.fullName)}. Your membership is confirmed`
  const html = layout({
    preheader: `Payment of ${inr(order.amount)} received. Order ${order.id}.`,
    body: `${h1(`Welcome in, ${esc(firstName(c.fullName))}.`)}
${p(`Your payment is confirmed and your seat in the next INVESCOM batch is reserved. Thank you for trusting us with your learning.`)}
${rows([
  ['Membership', esc(config.price.label)],
  ['Amount paid', `<strong>${inr(order.amount)}</strong>`],
  ['Order number', esc(order.id)],
  ['Paid on', esc(dateIST(order.paidAt))],
  ['Renewal', `${inr(config.price.renewal)} per year from your 2nd year`],
])}
<h2 style="margin:0 0 10px;font-family:${SERIF};font-weight:normal;font-size:21px;color:${C.ink};">What happens next</h2>
<ol style="margin:0 0 20px;padding-left:20px;">
  <li style="margin-bottom:8px;">Within 24 hours we will reach out on email and on WhatsApp at +91 ${esc(c.phone)} with your onboarding details.</li>
  <li style="margin-bottom:8px;">For learners enrolled by 15th January, the live course runs through your first month. You will get the schedule before it begins.</li>
  <li style="margin-bottom:8px;">When the batch starts, you watch the model portfolio being built from scratch, with every thesis shared.</li>
</ol>
${button(config.appUrl, 'Visit INVESCOM')}
${p(`Keep this email as your receipt. If anything looks wrong, just reply and we will sort it out.`)}
<p style="margin:0;">Mayank and Vinayak<br><span style="color:${C.muted};">INVESCOM</span></p>`,
  })
  const text = `Welcome to INVESCOM, ${firstName(c.fullName)}.

Your payment is confirmed.
Membership: ${config.price.label}
Amount paid: ${inr(order.amount)}
Order number: ${order.id}
Paid on: ${dateIST(order.paidAt)}

Within 24 hours we will reach out on email and on WhatsApp at +91 ${c.phone} with your onboarding details.
Reply to this email with any questions.`
  return { to: c.email, subject, html, text }
}

// Purchase: sent to the INVESCOM team.
export function purchaseAdmin(order) {
  const c = order.customer
  const exp = EXPERIENCE.find((o) => o.value === c.experience)?.label || c.experience
  const subject = `New member: ${c.fullName} paid ${inr(order.amount)} (${order.id})`
  const html = layout({
    preheader: `${c.fullName} from ${c.city} just joined.`,
    body: `${h1('New membership purchase')}
${p(`<strong>${esc(c.fullName)}</strong> has paid and joined. Their welcome email says we will reach out with onboarding details within 24 hours.`)}
${rows([
  ['Amount', `<strong>${inr(order.amount)}</strong>`],
  ['Order number', esc(order.id)],
  ['Payment reference', esc(order.payment?.reference || order.payment?.cfOrderId || 'n/a')],
  ['Provider', esc(order.provider)],
  ['Paid on', esc(dateIST(order.paidAt))],
  ['Name', esc(c.fullName)],
  ['Email', `<a href="mailto:${esc(c.email)}" style="color:${C.blue};">${esc(c.email)}</a>`],
  ['Mobile', `<a href="https://wa.me/91${esc(c.phone)}" style="color:${C.blue};">+91 ${esc(c.phone)}</a>`],
  ['City', esc(c.city)],
  ['Experience', esc(exp)],
  ['Holds stocks', esc(c.investsNow)],
  ['Heard about us', esc(c.source)],
  ['Wants to learn', esc(c.goal || 'Not given').replace(/\n/g, '<br>')],
])}`,
  })
  return { to: config.mail.admin, subject, html, text: `${c.fullName} (${c.email}, +91 ${c.phone}) paid ${inr(order.amount)}. Order ${order.id}.`, replyTo: c.email }
}

// Question form: sent to the INVESCOM team.
export function enquiryAdmin(e) {
  const subject = `Question from ${e.name}`
  const html = layout({
    preheader: e.question.slice(0, 90),
    body: `${h1('New question from the website')}
${rows([
  ['Name', esc(e.name)],
  ['Email', `<a href="mailto:${esc(e.email)}" style="color:${C.blue};">${esc(e.email)}</a>`],
  ['Received', esc(dateIST(e.createdAt))],
])}
<div style="padding:16px 18px;background:${C.cream};border-left:2px solid ${C.blue};white-space:pre-wrap;">${esc(e.question)}</div>
${p('<br>Reply to this email to answer them directly.')}`,
  })
  return { to: config.mail.admin, subject, html, text: `${e.name} (${e.email}) asked:\n\n${e.question}`, replyTo: e.email }
}

// Question form: acknowledgement to the person who asked.
export function enquiryCustomer(e) {
  const subject = 'We have your question'
  const html = layout({
    preheader: 'Thanks for writing to INVESCOM. We usually reply within a day.',
    body: `${h1(`Thanks, ${esc(firstName(e.name))}.`)}
${p('Your question reached us. One of us will reply to this email, usually within a day.')}
<div style="padding:16px 18px;background:${C.cream};border-left:2px solid ${C.blue};white-space:pre-wrap;margin-bottom:20px;">${esc(e.question)}</div>
${p(`While you wait, our free videos are on YouTube at <a href="https://www.youtube.com/@teaminvescom" style="color:${C.blue};">@teaminvescom</a>.`)}`,
  })
  return { to: e.email, subject, html, text: `Thanks, ${firstName(e.name)}. We have your question and will reply by email, usually within a day.` }
}
