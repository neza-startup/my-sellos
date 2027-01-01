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
}

const SMTP_ENV = {
  SMTP_HOST: 'smtp.mail.me.com',
  SMTP_PORT: '587',
  SMTP_USER: 'user@example.com',
  SMTP_PASS: 'secret',
  SMTP_FROM: 'Neza <noreply@example.com>',
}

function request(body, extra = {}) {
  return handleLeadRequest({
    method: 'POST',
    contentType: 'application/json',
    origin: 'http://localhost:5173',
    body: JSON.stringify(body),
    env: SMTP_ENV,
    sendMail: async () => {},
    fetchImpl: async () => {
      throw new Error('should not fetch')
    },
    ...extra,
  })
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
  const missing = await request({ ...valid, name: ' ' })
  assert.equal(missing.status, 400)
  assert.equal(missing.body.fields.name, 'Escribe tu nombre.')
  assert.equal(missing.body.fields.city, undefined)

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
  const result = await request(
    { ...valid, fax_number: 'https://spam.example' },
    {
      env: {},
      sendMail: async () => {
        throw new Error('should not mail')
      },
    },
  )
  assert.equal(result.status, 200)
  assert.deepEqual(result.body, { ok: true })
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
      sendMail: async (mail) => {
        sent.push(mail)
      },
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
  assert.doesNotMatch(sent[0].text, /Ciudad:/)
  assert.match(sent[0].text, /Correo electrónico: ana@example.com/)
  assert.match(sent[0].text, /Mensaje: —/)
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
    sendMail: async (mail) => {
      sent.push(mail)
    },
  })
  assert.equal(result.status, 200)
  assert.equal(sent[0].replyTo, undefined)
  assert.doesNotMatch(sent[0].text, /Correo electrónico:/)
  assert.doesNotMatch(sent[0].html, /Correo electrónico:/)
  assert.doesNotMatch(sent[0].text, /Ciudad:/)
  assert.doesNotMatch(sent[0].html, /Ciudad:/)
})

test('accepts a submission without city and still includes city when it is present', async () => {
  const withoutCity = await request(valid)
  assert.equal(withoutCity.status, 200)
  assert.equal(withoutCity.body.ok, true)

  const invalidCity = await request({ ...valid, city: '1' })
  assert.equal(invalidCity.status, 400)
  assert.equal(invalidCity.body.fields.city, 'Escribe tu ciudad.')

  const sent = []
  const withCity = await request(
    { ...valid, city: 'Cuernavaca' },
    {
      sendMail: async (mail) => {
        sent.push(mail)
      },
    },
  )
  assert.equal(withCity.status, 200)
  assert.match(sent[0].text, /Ciudad: Cuernavaca/)
  assert.match(sent[0].html, /Ciudad: <b>Cuernavaca<\/b>/)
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
    sendMail: async (mail) => {
      sent.push(mail)
    },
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
      sendMail: async (mail) => {
        sent.push(mail)
      },
    })
    assert.equal(result.status, 200)
    assert.equal(result.body.ok, true)
    assert.equal(sent.length, 1)
    assert.equal(received.length, 1)
    assert.equal(received[0].name, 'Ana López')
    assert.equal(received[0].businessName, 'Taquería El Güero')
    assert.equal(received[0].businessType, 'Taquería')
    assert.equal(received[0].whatsapp, '+527771234567')
    assert.equal(received[0].city, undefined)
    assert.equal(received[0].email, 'ana@example.com')
    assert.equal(received[0].source, LEAD_SOURCE)
    assert.equal(received[0].stage, LEAD_STAGE)
    assert.equal(received[0].source, 'mySellos landing')
    assert.equal(received[0].stage, 'Preventa')
    assert.equal(received[0].fax_number, undefined)
  } finally {
    server.close()
  }
})

test('accepts an optional message and includes it in the email and webhook payload', async () => {
  const sent = []
  const received = []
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
      contentType: 'application/json',
      origin: 'http://localhost:5173',
      body: JSON.stringify({
        ...valid,
        message: '  Quiero sellos para tacos.\nY una recompensa de 2x1.  ',
      }),
      env: { ...SMTP_ENV, MYSELLOS_LEADS_WEBHOOK_URL: `http://127.0.0.1:${port}/leads` },
      sendMail: async (mail) => {
        sent.push(mail)
      },
    })
    assert.equal(result.status, 200)
    assert.equal(sent.length, 1)
    assert.match(sent[0].text, /Mensaje: Quiero sellos para tacos\.\nY una recompensa de 2x1\./)
    assert.match(sent[0].html, /Quiero sellos para tacos\.<br\/>Y una recompensa de 2x1\./)
    assert.equal(received.length, 1)
    assert.equal(received[0].message, 'Quiero sellos para tacos.\nY una recompensa de 2x1.')
  } finally {
    server.close()
  }
})

test('treats a blank message as optional and shows an em dash in the email', async () => {
  const sent = []
  const result = await request(
    { ...valid, message: '   ' },
    {
      sendMail: async (mail) => {
        sent.push(mail)
      },
    },
  )
  assert.equal(result.status, 200)
  assert.match(sent[0].text, /Mensaje: —/)
  assert.match(sent[0].html, /<p>—<\/p>/)
})

test('rejects a message longer than 1000 characters without sending email', async () => {
  let mailed = false
  const result = await request(
    { ...valid, message: 'x'.repeat(1001) },
    {
      sendMail: async () => {
        mailed = true
      },
    },
  )
  assert.equal(result.status, 400)
  assert.equal(result.body.fields.message, 'El mensaje es demasiado largo.')
  assert.equal(mailed, false)
})

test('escapes HTML in the optional message', () => {
  const mail = leadEmail({
    ...valid,
    whatsapp: '+527771234567',
    message: 'Hola <script>alert(1)</script>\nsegunda línea',
    source: LEAD_SOURCE,
    stage: LEAD_STAGE,
    submittedAt: '2026-12-29T23:41:00.000Z',
  })
  assert.match(mail.html, /Hola &lt;script&gt;alert\(1\)&lt;\/script&gt;<br\/>segunda línea/)
  assert.doesNotMatch(mail.html, /<script>/)
})

test('degrades when sending the email fails', async () => {
  const down = await request(valid, {
    sendMail: async () => {
      throw new Error('smtp down')
    },
  })
  assert.equal(down.status, 502)
  assert.equal(down.body.ok, false)
  assert.equal(down.body.error, 'No pudimos guardar tu lugar. Inténtalo de nuevo en un momento o escríbenos por WhatsApp.')
})
