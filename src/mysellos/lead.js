export const BUSINESS_TYPES = [
  'Cafetería',
  'Taquería',
  'Panadería',
  'Barbería',
  'Restaurante',
  'Estética',
  'Otro',
]

export const LEAD_SOURCE = 'mySellos landing'
export const LEAD_STAGE = 'Preventa'

const NAME = /^[\p{L}][\p{L}\s'.’-]{1,79}$/u
const BUSINESS = /^[\p{L}0-9][\p{L}0-9\s&'’.+-]{1,99}$/u
const CITY = /^[\p{L}][\p{L}\s'.’-]{1,59}$/u
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const MESSAGES = {
  method: 'Método no permitido.',
  origin: 'No pudimos enviar el formulario desde este sitio.',
  type: 'El contenido debe ser JSON.',
  read: 'No pudimos leer la solicitud.',
  large: 'La solicitud es demasiado grande.',
  invalid: 'Revisa los datos e inténtalo de nuevo.',
  unset: 'El registro de preventa no está configurado todavía. Escríbenos por WhatsApp y te apartamos el lugar.',
  forward: 'No pudimos guardar tu lugar. Inténtalo de nuevo en un momento o escríbenos por WhatsApp.',
  unavailable: 'No pudimos enviar tus datos. Inténtalo de nuevo o escríbenos por WhatsApp.',
}

function asText(value) {
  if (typeof value !== 'string') return ''
  let cleaned = ''
  for (const char of value) {
    const code = char.charCodeAt(0)
    if (code > 31 && code !== 127) cleaned += char
  }
  return cleaned.replace(/\s+/g, ' ').trim()
}

export const MESSAGE_MAX_LENGTH = 1000

function asMessage(value) {
  if (typeof value !== 'string') return ''
  let cleaned = ''
  for (const char of value) {
    const code = char.charCodeAt(0)
    if (char === '\n' || char === '\r' || (code > 31 && code !== 127)) cleaned += char
  }
  return cleaned.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim()
}

export function normalizePhone(value) {
  const digits = asText(String(value ?? '')).replace(/\D/g, '')
  if (digits.length === 10) return `+52${digits}`
  if (digits.length === 12 && digits.startsWith('52')) return `+${digits}`
  if (digits.length === 13 && digits.startsWith('521')) return `+52${digits.slice(3)}`
  return ''
}

export function originAllowed(origin) {
  if (!origin) return true
  let host
  try {
    host = new URL(origin).hostname.toLowerCase()
  } catch {
    return false
  }
  if (host === 'localhost' || host === '127.0.0.1') return true
  if (
    host === 'nezastartup.com' ||
    host === 'www.nezastartup.com' ||
    host === 'mysellos.nezastartup.com' ||
    host === 'www.mysellos.nezastartup.com'
  ) {
    return true
  }
  return host.endsWith('.vercel.app')
}

export function validateLead(input) {
  const data = input && typeof input === 'object' && !Array.isArray(input) ? input : {}
  if (asText(data.fax_number)) return { ok: true, dropped: true }

  const fields = {}
  const businessType = asText(data.businessType)
  const businessName = asText(data.businessName)
  const name = asText(data.name)
  const city = asText(data.city)
  const whatsapp = normalizePhone(data.whatsapp)
  const email = asText(data.email).toLowerCase()
  const message = asMessage(data.message)

  if (!BUSINESS_TYPES.includes(businessType)) fields.businessType = 'Elige el tipo de negocio.'
  if (!BUSINESS.test(businessName)) fields.businessName = 'Escribe el nombre de tu negocio.'
  if (!NAME.test(name)) fields.name = 'Escribe tu nombre.'
  if (!whatsapp) fields.whatsapp = 'Escribe un teléfono de 10 dígitos.'
  if (city && !CITY.test(city)) fields.city = 'Escribe tu ciudad.'
  if (email && (email.length > 120 || !EMAIL.test(email))) fields.email = 'Escribe un correo válido.'
  if (message.length > MESSAGE_MAX_LENGTH) fields.message = 'El mensaje es demasiado largo.'

  if (Object.keys(fields).length > 0) return { ok: false, fields }

  const lead = {
    name,
    businessName,
    businessType,
    whatsapp,
    message,
    source: LEAD_SOURCE,
    stage: LEAD_STAGE,
    submittedAt: new Date().toISOString(),
  }
  if (city) lead.city = city
  if (email) lead.email = email
  return { ok: true, lead }
}
