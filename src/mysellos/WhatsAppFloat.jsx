import { createPortal } from 'react-dom'
import { WhatsAppIcon } from './icons.jsx'

export const WHATSAPP_FLOAT_URL = 'https://wa.me/527774447232'

function WhatsAppFloat() {
  return createPortal(
    <a
      className="wa-float"
      href={WHATSAPP_FLOAT_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Mándanos mensaje por WhatsApp"
    >
      <span className="wa-float-label">Mándanos mensaje</span>
      <span className="wa-float-btn">
        <WhatsAppIcon />
      </span>
    </a>,
    document.body,
  )
}

export default WhatsAppFloat
