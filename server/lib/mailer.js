// Sends email over SMTP. With no SMTP_HOST set, each email is saved to server/data/outbox
// as an .html file instead, so the whole flow can be tested locally without sending anything.

import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import nodemailer from 'nodemailer'
import { config } from '../config.js'

let transport

function getTransport() {
  if (transport !== undefined) return transport
  const m = config.mail
  transport = m.host
    ? nodemailer.createTransport({
        host: m.host,
        port: m.port,
        secure: m.secure,
        auth: m.user ? { user: m.user, pass: m.pass } : undefined,
      })
    : null
  return transport
}

export const mailMode = () => (getTransport() ? 'smtp' : 'outbox')

export async function sendMail({ to, subject, html, text, replyTo }) {
  const message = {
    from: config.mail.from,
    to,
    subject,
    html,
    text,
    replyTo: replyTo || config.mail.replyTo,
  }

  const t = getTransport()
  if (t) {
    const info = await t.sendMail(message)
    return { id: info.messageId, mode: 'smtp' }
  }

  const dir = path.join(config.dataDir, 'outbox')
  await mkdir(dir, { recursive: true })
  const stamp = new Date().toISOString().replace(/[:.]/g, '-')
  const slug = subject.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 50)
  const file = path.join(dir, `${stamp}-${slug}.html`)
  const header = `<!-- To: ${to}\n     Subject: ${subject}\n     Reply-To: ${message.replyTo} -->\n`
  await writeFile(file, header + html)
  console.log(`[mail] outbox: "${subject}" to ${to} saved as ${path.basename(file)}`)
  return { id: path.basename(file), mode: 'outbox' }
}
