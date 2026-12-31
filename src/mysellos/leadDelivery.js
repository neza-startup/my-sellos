import nodemailer from 'nodemailer'
import { MESSAGES, originAllowed, validateLead } from './lead.js'

export const LEAD_TO_EMAIL = 'contact@nezastartup.com'
export const LEAD_TIMEZONE = 'America/Mexico_City'

function webhookUrl(env) {
  const raw = String(env?.MYSELLOS_LEADS_WEBHOOK_URL || '').trim()
  if (!raw) return { missing: true }
  let url
  try {
    url = new URL(raw)
  } catch {
    return { invalid: true }
  }
  const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1'
  if (url.protocol === 'https:' || (url.protocol === 'http:' && local)) return { url }
  return { invalid: true }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

export function smtpConfig(env) {
  const user = String(env?.SMTP_USER || '').trim()
  const pass = String(env?.SMTP_PASS || '').trim()
  const from = String(env?.SMTP_FROM || '').trim()
  if (!user || !pass || !from) return null

  const port = Number(env?.SMTP_PORT || 587)
  return {
    host: String(env?.SMTP_HOST || 'smtp.mail.me.com').trim() || 'smtp.mail.me.com',
    port: Number.isFinite(port) ? port : 587,
    secure: false,
    auth: { user, pass },
    from,
    to: LEAD_TO_EMAIL,
  }
}

export function formatSubmittedAt(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return String(iso || '')
  return new Intl.DateTimeFormat('es-MX', {
    timeZone: LEAD_TIMEZONE,
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(date)
}

export function whatsappLink(whatsapp) {
  const digits = String(whatsapp || '').replace(/\D/g, '')
  return digits ? `https://wa.me/${digits}` : ''
}

export function leadEmail(lead) {
  const submitted = formatSubmittedAt(lead.submittedAt)
  const waLink = whatsappLink(lead.whatsapp)
  const emailLine = lead.email ? lead.email : ''

  const textLines = [
    'Nuevo lead mySellos (Preventa)',
    '',
    `Tipo de negocio: ${lead.businessType}`,
    `Nombre del negocio: ${lead.businessName}`,
    `Nombre: ${lead.name}`,
    `WhatsApp: ${lead.whatsapp}${waLink ? ` (${waLink})` : ''}`,
    `Ciudad: ${lead.city}`,
  ]
  if (emailLine) textLines.push(`Correo electrónico: ${emailLine}`)
  textLines.push(
    `Origen: ${lead.source}`,
    `Etapa: ${lead.stage}`,
    `Enviado: ${submitted}`,
  )

  const htmlParts = [
    '<p>Nuevo lead mySellos (Preventa)</p>',
    `<p>Tipo de negocio: <b>${escapeHtml(lead.businessType)}</b></p>`,
    `<p>Nombre del negocio: <b>${escapeHtml(lead.businessName)}</b></p>`,
    `<p>Nombre: <b>${escapeHtml(lead.name)}</b></p>`,
    waLink
      ? `<p>WhatsApp: <b><a href="${escapeHtml(waLink)}">${escapeHtml(lead.whatsapp)}</a></b></p>`
      : `<p>WhatsApp: <b>${escapeHtml(lead.whatsapp)}</b></p>`,
    `<p>Ciudad: <b>${escapeHtml(lead.city)}</b></p>`,
  ]
  if (emailLine) htmlParts.push(`<p>Correo electrónico: <b>${escapeHtml(emailLine)}</b></p>`)
  htmlParts.push(
    `<p>Origen: <b>${escapeHtml(lead.source)}</b></p>`,
    `<p>Etapa: <b>${escapeHtml(lead.stage)}</b></p>`,
    `<p>Enviado: <b>${escapeHtml(submitted)}</b></p>`,
  )

  return {
    subject: `Nuevo lead mySellos (Preventa): ${lead.businessName} · ${lead.businessType}`.replace(/[\r\n]+/g, ' '),
    text: textLines.join('\n'),
    html: htmlParts.join('\n    '),
  }
}

function sendWithSmtp(mail, smtp) {
  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: smtp.auth,
  })
  return transporter.sendMail(mail)
}

function smtpFailureLog(error) {
  const code = error?.code || ''
  const responseCode = error?.responseCode ?? ''
  const command = error?.command || ''
  return `mysellos lead: SMTP failed code=${code} responseCode=${responseCode} command=${command}`
}

function addressList(value) {
  if (!Array.isArray(value)) return []
  return value.map((entry) => String(entry || '').toLowerCase())
}

function recipientAccepted(info, recipient) {
  const target = String(recipient || '').toLowerCase()
  if (!target) return false
  return addressList(info?.accepted).some((entry) => entry === target || entry.includes(target))
}

async function forwardWebhook(lead, env, fetchImpl) {
  const webhook = webhookUrl(env)
  if (webhook.missing) return
  if (webhook.invalid) {
    console.error('mysellos lead: webhook URL is invalid')
    return
  }

  try {
    const response = await fetchImpl(webhook.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(lead),
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) {
      console.error(`mysellos lead: webhook responded ${response.status}`)
    }
  } catch (error) {
    console.error(`mysellos lead: webhook request failed (${error?.name || 'Error'})`)
  }
}

export async function processLead(input, env, fetchImpl = fetch, sendMail) {
  const validated = validateLead(input)
  if (validated.dropped) {
    console.warn('mysellos lead: honeypot drop')
    return { status: 200, body: { ok: true } }
  }
  if (!validated.ok) {
    return { status: 400, body: { ok: false, error: MESSAGES.invalid, fields: validated.fields } }
  }

  const smtp = smtpConfig(env)
  if (!smtp) {
    console.error('mysellos lead: SMTP_USER, SMTP_PASS, or SMTP_FROM is not set')
    return { status: 503, body: { ok: false, error: MESSAGES.unset } }
  }

  const message = leadEmail(validated.lead)
  const mail = {
    from: smtp.from,
    to: smtp.to,
    subject: message.subject,
    text: message.text,
    html: message.html,
  }
  if (validated.lead.email) mail.replyTo = validated.lead.email

  let info
  try {
    const deliver = sendMail || ((payload) => sendWithSmtp(payload, smtp))
    info = await deliver(mail)
  } catch (error) {
    console.warn(smtpFailureLog(error))
    return { status: 502, body: { ok: false, error: MESSAGES.forward } }
  }

  const acceptedCount = Array.isArray(info?.accepted) ? info.accepted.length : 0
  if (!recipientAccepted(info, smtp.to)) {
    console.warn(`mysellos lead: SMTP recipient not accepted accepted=${acceptedCount}`)
    return { status: 502, body: { ok: false, error: MESSAGES.forward } }
  }

  console.info(`mysellos lead: SMTP accepted messageId=${info?.messageId || ''} accepted=${acceptedCount}`)

  await forwardWebhook(validated.lead, env, fetchImpl)
  return { status: 200, body: { ok: true } }
}

export async function handleLeadRequest({ method, contentType, origin, body, env, fetchImpl, sendMail }) {
  if (method !== 'POST') return { status: 405, body: { ok: false, error: MESSAGES.method } }
  if (!originAllowed(origin)) return { status: 403, body: { ok: false, error: MESSAGES.origin } }
  if (!String(contentType || '').toLowerCase().includes('application/json')) {
    return { status: 415, body: { ok: false, error: MESSAGES.type } }
  }

  let data = body
  if (typeof data === 'string') {
    if (data.length > 8000) return { status: 413, body: { ok: false, error: MESSAGES.large } }
    try {
      data = JSON.parse(data || '')
    } catch {
      return { status: 400, body: { ok: false, error: MESSAGES.read } }
    }
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { status: 400, body: { ok: false, error: MESSAGES.read } }
  }
  return processLead(data, env, fetchImpl, sendMail)
}
