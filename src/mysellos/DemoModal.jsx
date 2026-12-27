import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faCalendar, faClock, faVideo, faXmark } from '@fortawesome/free-solid-svg-icons'
import { NEZA_STAR_SRC, WHATSAPP_DEMO_URL } from './calendly.js'
import CalendlyEmbed, { CALENDLY_CARD_HEIGHT } from './CalendlyEmbed.jsx'
import ExternalArrow from './ExternalArrow.jsx'

const DETAILS = [
  [faClock, '30 min'],
  [faVideo, 'Videollamada'],
  [faCalendar, 'Agenda la reunión sin compromiso'],
]

function lockBodyScroll() {
  const scrollY = window.scrollY || document.documentElement.scrollTop
  const { body, documentElement } = document
  const previous = {
    overflow: body.style.overflow,
    position: body.style.position,
    top: body.style.top,
    width: body.style.width,
    htmlOverflow: documentElement.style.overflow,
    htmlScrollBehavior: documentElement.style.scrollBehavior,
  }
  body.style.overflow = 'hidden'
  body.style.position = 'fixed'
  body.style.top = `-${scrollY}px`
  body.style.width = '100%'
  documentElement.style.overflow = 'hidden'
  return () => {
    body.style.overflow = previous.overflow
    body.style.position = previous.position
    body.style.top = previous.top
    body.style.width = previous.width
    documentElement.style.overflow = previous.htmlOverflow
    documentElement.style.scrollBehavior = 'auto'
    window.scrollTo({ top: scrollY, left: 0, behavior: 'instant' })
    documentElement.style.scrollBehavior = previous.htmlScrollBehavior
  }
}

function useDesktopModal() {
  const [desktop, setDesktop] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(min-width: 1100px)').matches
  ))

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1100px)')
    const sync = () => setDesktop(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  return desktop
}

export default function DemoModal({ open, onClose }) {
  const titleId = useId()
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const lastFocusRef = useRef(null)
  const desktop = useDesktopModal()

  useEffect(() => {
    if (!open) return undefined

    lastFocusRef.current = document.activeElement
    document.body.classList.add('ms-demo-modal-open')
    const unlock = lockBodyScroll()
    const frame = window.requestAnimationFrame(() => {
      dialogRef.current?.focus()
    })

    function onKey(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = [...dialogRef.current.querySelectorAll(
        'button, [href], iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )].filter((el) => !el.hasAttribute('disabled'))
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('keydown', onKey)
      unlock()
      document.body.classList.remove('ms-demo-modal-open')
      if (lastFocusRef.current && typeof lastFocusRef.current.focus === 'function') {
        lastFocusRef.current.focus()
      }
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div
      className="ms-demo-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        className="ms-demo-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <div className="ms-demo-dialog-bar">
          <button
            ref={closeRef}
            type="button"
            className="ms-demo-close"
            aria-label="Cerrar"
            onClick={onClose}
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>
        <div className="ms-demo-dialog-body">
          <aside className="ms-demo-dialog-side">
            <div className="ms-demo-brand">
              <img alt="" src={NEZA_STAR_SRC} width="18" height="18" />
              <span>Neza Startup</span>
            </div>
            <h2 id={titleId}>Agenda tu demo personalizada</h2>
            <p className="ms-demo-dialog-lead">
              Platiquemos de tu negocio y te mostramos en vivo cómo se vería tu tarjeta de lealtad digital en Apple Wallet y Google Wallet.
            </p>
            <ul className="ms-demo-dialog-meta">
              {DETAILS.map(([icon, label]) => (
                <li key={label}>
                  <FontAwesomeIcon icon={icon} aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            <a className="ms-demo-wa ms-demo-dialog-wa" href={WHATSAPP_DEMO_URL} target="_blank" rel="noopener noreferrer">
              <span>
                ¿Dudas? Escríbenos por
                {' '}
                <span className="ms-demo-wa-brand">
                  <span className="ms-demo-wa-name">WhatsApp</span>
                  <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
                  <ExternalArrow />
                </span>
              </span>
            </a>
          </aside>
          <div className="ms-demo-dialog-cal">
            <CalendlyEmbed
              crop={desktop}
              minHeight={CALENDLY_CARD_HEIGHT}
            />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
