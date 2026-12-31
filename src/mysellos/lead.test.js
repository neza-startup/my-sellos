import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import test from 'node:test'
import { LEAD_SOURCE, LEAD_STAGE } from './lead.js'
import {
  LEAD_TO_EMAIL,
  formatSubmittedAt,
  handleLeadRequest,
  leadEmail,
} from './leadDelivery.js'

const valid = {
  businessType: 'Taquería',
  businessName: 'Taquería El Güero',
  name: 'Ana López',
  whatsapp: '777 123 4567',
  city: 'Cuernavaca',
}

const SMTP_ENV = {
  SMTP_HOST: 'smtp.mail.me.com',
  SMTP_PORT: '587',
  SMTP_USER: 'user@example.com',
  SMTP_PASS: 'secret',
  SMTP_FROM: 'Neza <noreply@example.com>',
}

function acceptedMail(mail, sent) {
  if (sent) sent.push(mail)
  return {
    accepted: [LEAD_TO_EMAIL],
    rejected: [],
    messageId: '<test-message@smtp>',
  }
}

function request(body, extra = {}) {
  return handleLeadRequest({
    method: 'POST',
    contentType: 'application/json',
    origin: 'http://localhost:5173',
    body: JSON.stringify(body),
    env: SMTP_ENV,
    sendMail: async (mail) => acceptedMail(mail),
    fetchImpl: async () => {
      throw new Error('should not fetch')
    },
    ...extra,
  })
}

function captureLogs() {
  const lines = []
  const original = {
    info: console.info,
    warn: console.warn,
    error: console.error,
  }
  const record = (level) => (...args) => {
    lines.push(`${level}:${args.map(String).join(' ')}`)
  }
  console.info = record('info')
  console.warn = record('warn')
  console.error = record('error')
  return {
    lines,
    restore() {
      console.info = original.info
      console.warn = original.warn
      console.error = original.error
    },
  }
}

test('rejects non-POST and bad content type without sending email', async () => {
  let called = false
  const sendMail = async () => {
    called = true
  }
  const method = await request(valid, { method: 'GET', sendMail })
  assert.equal(method.status, 405)
  const type = await request(valid, { contentType: 'text/plain', sendMail })
  assert.equal(type.status, 415)
  assert.equal(called, false)
})

test('validates required fields and the phone number', async () => {
  const missing = await request({ ...valid, name: ' ', city: '' })
  assert.equal(missing.status, 400)
  assert.equal(missing.body.fields.name, 'Escribe tu nombre.')
  assert.equal(missing.body.fields.city, 'Escribe tu ciudad.')

  const phone = await request({ ...valid, whatsapp: '123' })
  assert.equal(phone.status, 400)
  assert.equal(phone.body.fields.whatsapp, 'Escribe un teléfono de 10 dígitos.')

  const type = await request({ ...valid, businessType: 'Hotel' })
  assert.equal(type.status, 400)
  assert.equal(type.body.fields.businessType, 'Elige el tipo de negocio.')
})

test('returns a clear error and does not throw when SMTP is unset', async () => {
  let mailed = false
  const result = await request(valid, {
    env: {},
    sendMail: async () => {
      mailed = true
    },
  })
  assert.equal(result.status, 503)
  assert.equal(result.body.ok, false)
  assert.match(result.body.error, /no está configurado/)
  assert.equal(mailed, false)
})

test('returns 503 when SMTP is unset even if the webhook is configured', async () => {
  const result = await request(valid, {
    env: { MYSELLOS_LEADS_WEBHOOK_URL: 'http://127.0.0.1:9/hook' },
    sendMail: async () => {
      throw new Error('should not mail')
    },
    fetchImpl: async () => {
      throw new Error('should not fetch')
    },
  })
  assert.equal(result.status, 503)
  assert.match(result.body.error, /no está configurado/)
})

test('drops honeypot submissions without sending email', async () => {
  const logs = captureLogs()
  try {
    const result = await request(
      { ...valid, nz_hp_check: 'https://spam.example' },
      {
        env: {},
        sendMail: async () => {
          throw new Error('should not mail')
        },
      },
    )
    assert.equal(result.status, 200)
    assert.deepEqual(result.body, { ok: true })
    assert.equal(logs.lines.some((line) => line.includes('honeypot drop')), true)
    assert.equal(logs.lines.some((line) => line.includes(valid.name)), false)
    assert.equal(logs.lines.some((line) => line.includes(valid.whatsapp)), false)
    assert.equal(logs.lines.some((line) => line.includes(valid.businessName)), false)
  } finally {
    logs.restore()
  }
})

test('does not treat the old fax_number field as a honeypot', async () => {
  const sent = []
  const result = await request(
    { ...valid, fax_number: '7774447232' },
    {
      sendMail: async (mail) => acceptedMail(mail, sent),
    },
  )
  assert.equal(result.status, 200)
  assert.equal(result.body.ok, true)
  assert.equal(sent.length, 1)
})

test('rejects a foreign origin', async () => {
  const result = await request(valid, { origin: 'https://evil.example' })
  assert.equal(result.status, 403)
})

test('sends a Spanish email with escaped HTML and a WhatsApp link', async () => {
  const sent = []
  const result = await request(
    {
      ...valid,
      businessName: 'Taquería & Café',
      email: 'ana@example.com',
      source: 'spoofed',
      stage: 'Otro',
    },
    {
      sendMail: async (mail) => acceptedMail(mail, sent),
    },
  )

  assert.equal(result.status, 200)
  assert.equal(result.body.ok, true)
  assert.equal(sent.length, 1)
  assert.equal(sent[0].to, LEAD_TO_EMAIL)
  assert.equal(sent[0].from, SMTP_ENV.SMTP_FROM)
  assert.equal(sent[0].replyTo, 'ana@example.com')
  assert.equal(sent[0].subject, 'Nuevo lead mySellos (Preventa): Taquería & Café · Taquería')
  assert.match(sent[0].text, /Tipo de negocio: Taquería/)
  assert.match(sent[0].text, /Nombre del negocio: Taquería & Café/)
  assert.match(sent[0].text, /Nombre: Ana López/)
  assert.match(sent[0].text, /WhatsApp: \+527771234567 \(https:\/\/wa\.me\/527771234567\)/)
  assert.match(sent[0].text, /Ciudad: Cuernavaca/)
  assert.match(sent[0].text, /Correo electrónico: ana@example.com/)
  assert.match(sent[0].text, /Origen: mySellos landing/)
  assert.match(sent[0].text, /Etapa: Preventa/)
  assert.match(sent[0].text, /Enviado: /)
  assert.match(sent[0].html, /Taquería &amp; Café/)
  assert.match(sent[0].html, /href="https:\/\/wa\.me\/527771234567"/)
})

test('escapes HTML in the email body', () => {
  const mail = leadEmail({
    name: 'Ana <script>alert(1)</script>',
    businessName: 'Café <Central>',
    businessType: 'Cafetería',
    whatsapp: '+527771234567',
    city: 'Cuernavaca',
    email: 'ana@example.com',
    source: LEAD_SOURCE,
    stage: LEAD_STAGE,
    submittedAt: '2026-12-29T23:41:00.000Z',
  })
  assert.match(mail.html, /Café &lt;Central&gt;/)
  assert.match(mail.html, /Ana &lt;script&gt;alert\(1\)&lt;\/script&gt;/)
  assert.doesNotMatch(mail.html, /<script>/)
})

test('omits reply-to and email line when the lead has no email', async () => {
  const sent = []
  const result = await request(valid, {
    sendMail: async (mail) => acceptedMail(mail, sent),
  })
  assert.equal(result.status, 200)
  assert.equal(sent[0].replyTo, undefined)
  assert.doesNotMatch(sent[0].text, /Correo electrónico:/)
  assert.doesNotMatch(sent[0].html, /Correo electrónico:/)
})

test('formats the submitted time in America/Mexico_City', () => {
  const formatted = formatSubmittedAt('2026-12-29T23:41:00.000Z')
  assert.match(formatted, /2026/)
  const mail = leadEmail({
    ...valid,
    whatsapp: '+527771234567',
    source: LEAD_SOURCE,
    stage: LEAD_STAGE,
    submittedAt: '2026-12-29T23:41:00.000Z',
  })
  assert.match(mail.text, new RegExp(`Enviado: ${formatted.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`))
})

test('succeeds when email is sent even if the optional webhook fails', async () => {
  const sent = []
  const result = await request(valid, {
    env: { ...SMTP_ENV, MYSELLOS_LEADS_WEBHOOK_URL: 'http://127.0.0.1:9/hook' },
    sendMail: async (mail) => acceptedMail(mail, sent),
    fetchImpl: async () => ({ ok: false, status: 500 }),
  })
  assert.equal(result.status, 200)
  assert.equal(result.body.ok, true)
  assert.equal(sent.length, 1)
})

test('forwards the lead to the webhook after email succeeds', async () => {
  const received = []
  const sent = []
  const server = createServer((req, res) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => {
      received.push(JSON.parse(Buffer.concat(chunks).toString('utf8')))
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end('{"ok":true}')
    })
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const { port } = server.address()

  try {
    const result = await handleLeadRequest({
      method: 'POST',
      contentType: 'application/json; charset=utf-8',
      origin: 'https://mysellos.nezastartup.com',
      body: JSON.stringify({ ...valid, email: 'ana@example.com', source: 'spoofed', stage: 'Otro' }),
      env: { ...SMTP_ENV, MYSELLOS_LEADS_WEBHOOK_URL: `http://127.0.0.1:${port}/leads` },
      sendMail: async (mail) => acceptedMail(mail, sent),
    })
    assert.equal(result.status, 200)
    assert.equal(result.body.ok, true)
    assert.equal(sent.length, 1)
    assert.equal(received.length, 1)
    assert.equal(received[0].name, 'Ana López')
    assert.equal(received[0].businessName, 'Taquería El Güero')
    assert.equal(received[0].businessType, 'Taquería')
    assert.equal(received[0].whatsapp, '+527771234567')
    assert.equal(received[0].city, 'Cuernavaca')
    assert.equal(received[0].email, 'ana@example.com')
    assert.equal(received[0].source, LEAD_SOURCE)
    assert.equal(received[0].stage, LEAD_STAGE)
    assert.equal(received[0].source, 'mySellos landing')
    assert.equal(received[0].stage, 'Preventa')
    assert.equal(received[0].nz_hp_check, undefined)
    assert.equal(received[0].fax_number, undefined)
  } finally {
    server.close()
  }
})

test('degrades when sending the email fails', async () => {
  const logs = captureLogs()
  try {
    const down = await request(valid, {
      sendMail: async () => {
        const error = new Error('smtp down')
        error.code = 'ECONNECTION'
        error.responseCode = 421
        error.command = 'CONN'
        throw error
      },
    })
    assert.equal(down.status, 502)
    assert.equal(down.body.ok, false)
    assert.equal(down.body.error, 'No pudimos guardar tu lugar. Inténtalo de nuevo en un momento o escríbenos por WhatsApp.')
    assert.equal(
      logs.lines.some((line) => line.includes('SMTP failed code=ECONNECTION responseCode=421 command=CONN')),
      true,
    )
    assert.equal(logs.lines.some((line) => line.includes(valid.name)), false)
    assert.equal(logs.lines.some((line) => line.includes(SMTP_ENV.SMTP_PASS)), false)
  } finally {
    logs.restore()
  }
})

test('returns 502 when SMTP does not accept the contact inbox', async () => {
  const logs = captureLogs()
  try {
    const result = await request(valid, {
      sendMail: async () => ({
        accepted: [],
        rejected: [LEAD_TO_EMAIL],
        messageId: '<rejected@smtp>',
      }),
    })
    assert.equal(result.status, 502)
    assert.equal(result.body.ok, false)
    assert.equal(logs.lines.some((line) => line.includes('SMTP recipient not accepted')), true)
    assert.equal(logs.lines.some((line) => line.includes(valid.name)), false)
  } finally {
    logs.restore()
  }
})

test('logs SMTP acceptance without lead personal data', async () => {
  const logs = captureLogs()
  try {
    const result = await request(valid)
    assert.equal(result.status, 200)
    assert.equal(
      logs.lines.some((line) => line.includes('SMTP accepted messageId=<test-message@smtp> accepted=1')),
      true,
    )
    assert.equal(logs.lines.some((line) => line.includes(valid.name)), false)
    assert.equal(logs.lines.some((line) => line.includes(valid.whatsapp)), false)
    assert.equal(logs.lines.some((line) => line.includes(valid.businessName)), false)
    assert.equal(logs.lines.some((line) => line.includes(SMTP_ENV.SMTP_PASS)), false)
  } finally {
    logs.restore()
  }
})
