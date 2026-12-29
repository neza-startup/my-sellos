import { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import CalendlyEmbed from './CalendlyEmbed.jsx'
import ContactOptionsLink from './ContactOptionsLink.jsx'

const CHECKS = [
  'Vemos cómo funcionaría para tu negocio',
  'Resolvemos todas tus dudas en el momento',
  'Agenda la reunión sin compromiso',
]

export default function DemoSection() {
  const rootRef = useRef(null)
  const [embedReady, setEmbedReady] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const node = rootRef.current
    if (!node || embedReady) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEmbedReady(true)
          observer.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [embedReady])

  return (
    <div className="ms-demo" ref={rootRef}>
      <div className="ms-demo-copy">
        <h2>Conoce cómo se vería tu tarjeta de lealtad digital</h2>
        <p className="ms-demo-lead">
          Platiquemos de tu negocio y te mostramos en vivo cómo se vería tu tarjeta de lealtad digital en Apple Wallet y Google Wallet.
        </p>
        <ul className="ms-demo-checks">
          {CHECKS.map((item) => (
            <li key={item}>
              <span className="ms-demo-check" aria-hidden="true">
                <FontAwesomeIcon icon={faCheck} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <ContactOptionsLink />
      </div>
      <div className="ms-demo-cal">
        {embedReady ? (
          <CalendlyEmbed title="Selecciona día y hora para tu demo" heightPad={0} compactMobile />
        ) : (
          <div className="ms-demo-cal-placeholder" aria-hidden="true" />
        )}
      </div>
    </div>
  )
}
