import { useEffect, useRef, useState } from 'react'
import BrandLockup from './BrandLockup.jsx'
import Footer from './Footer.jsx'
import { BenefitIcon, GoldStar, MenuToggleIcon } from './icons.jsx'
import PhoneMockup from './PhoneMockup.jsx'
import PresaleForm, { WHATSAPP_URL } from './PresaleForm.jsx'

const NAV = [
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#ejemplos', label: 'Ejemplos' },
]

const NAV_MODES = [
  { id: 'frosted', label: 'Frosted' },
  { id: 'pill', label: 'Floating Pill' },
  { id: 'shadow', label: 'White + Shadow' },
]

function readNavMode() {
  const value = new URLSearchParams(window.location.search).get('nav')
  return NAV_MODES.some((mode) => mode.id === value) ? value : 'frosted'
}

function isPreviewHost() {
  const host = window.location.hostname
  if (host === 'localhost' || host === '127.0.0.1') return true
  return host.endsWith('.vercel.app') && host !== 'my-sellos.vercel.app'
}

function writeNavMode(mode) {
  const url = new URL(window.location.href)
  url.searchParams.set('nav', mode)
  window.history.replaceState({}, '', url)
}

const STEPS = [
  {
    title: 'Escanea el QR',
    body: 'Tu cliente escanea el código en tu mostrador. Sin descargar nada.',
  },
  {
    title: 'Junta sellos',
    body: 'Cada compra suma un sello en su tarjeta digital, directo en su celular.',
  },
  {
    title: 'Gana su premio',
    body: 'Al completar la tarjeta recibe su recompensa y regresa por más.',
  },
]

const BENEFITS = [
  {
    icon: 'repeat',
    title: 'Clientes que regresan',
    body: 'Un motivo claro para volver a tu negocio cada semana.',
  },
  {
    icon: 'tag',
    title: 'Con tu marca',
    body: 'Colores, logo y premios personalizados para tu negocio.',
  },
  {
    icon: 'userCheck',
    title: 'Ve quién regresa',
    body: 'Panel simple con visitas, sellos y premios canjeados.',
  },
  {
    icon: 'bell',
    title: 'Promos y recordatorios',
    body: 'Le llegan directo a su celular: promos, días especiales y “¡te falta 1 sello!”',
  },
]

const EXAMPLES = [
  { name: 'Café Luna', reward: '6 cafés = 1 gratis', total: 6, filled: 4, theme: 'cafe' },
  { name: 'Barbería Norte', reward: '6 cortes = 1 gratis', total: 6, filled: 4, theme: 'barber' },
  { name: 'Tacos Doña Mary', reward: '6 órdenes = 1 gratis', total: 6, filled: 4, theme: 'tacos' },
  { name: 'Estética Bella', reward: '6 visitas = 20% off', total: 6, filled: 4, theme: 'beauty' },
]

function Stamps({ total, filled }) {
  return (
    <div className={total > 8 ? 'stamps dense' : 'stamps'} aria-hidden="true">
      {Array.from({ length: total }, (_, index) => (
        <span key={index} className={index < filled ? 'stamp on' : 'stamp'} />
      ))}
    </div>
  )
}

function Header({ mode }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const buttonRef = useRef(null)
  const firstLinkRef = useRef(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    const threshold = mode === 'frosted' ? 8 : 24
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [mode])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')
    const onChange = () => {
      if (media.matches) setOpen(false)
    }
    onChange()
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (open) {
      wasOpen.current = true
      firstLinkRef.current?.focus()
      return
    }
    if (wasOpen.current) buttonRef.current?.focus()
  }, [open])

  const close = () => setOpen(false)
  const headerClass = [
    'header',
    `nav-${mode}`,
    scrolled ? 'is-scrolled' : '',
    open ? 'is-menu-open' : '',
  ].filter(Boolean).join(' ')

  return (
    <header className={headerClass} id="top">
      <div className="header-inner">
        <BrandLockup />
        <div className="header-actions">
          <nav className={open ? 'nav open' : 'nav'} id="site-menu" aria-label="Secciones">
            {NAV.map((item, index) => (
              <a key={item.href} href={item.href} onClick={close} ref={index === 0 ? firstLinkRef : undefined}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="btn btn-primary btn-nav" href="#preventa">Prueba gratis</a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((value) => !value)}
            ref={buttonRef}
          >
            <MenuToggleIcon open={open} />
          </button>
        </div>
      </div>
    </header>
  )
}

function NavSwitcher({ mode, onChange }) {
  if (!isPreviewHost()) return null

  return (
    <div className="nav-switcher" role="group" aria-label="Navbar preview">
      {NAV_MODES.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={mode === item.id}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

function App() {
  const [navMode, setNavMode] = useState(readNavMode)

  useEffect(() => {
    const onPop = () => setNavMode(readNavMode())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const changeNavMode = (mode) => {
    writeNavMode(mode)
    setNavMode(mode)
  }

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header mode={navMode} />
      <NavSwitcher mode={navMode} onChange={changeNavMode} />
      <main id="contenido">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">
                <GoldStar size={14} />
                <strong>mySellos</strong>
                <span className="hero-dot" aria-hidden="true" />
                <span>Tarjetas de lealtad digitales</span>
                <span className="preventa-chip">Preventa</span>
              </p>
              <h1>Haz que tus clientes regresen.</h1>
              <p className="lede">Para cafeterías, taquerías, panaderías, barberías, restaurantes y negocios locales.</p>
              <p className="hero-body">Olvídate de las tarjetas de papel que se pierden. Tus clientes juntan sellos desde su celular y tú ves quién regresa y cuándo. Todo personalizado con tu marca.</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#preventa">Quiero mi tarjeta</a>
                <a className="btn btn-ghost" href="#como-funciona">Ver cómo funciona</a>
              </div>
              <p className="fine">Sin app que descargar • Compatible con Apple Wallet y Google Wallet • Precio regular $229 MXN/mes</p>
            </div>
            <PhoneMockup />
          </div>
        </section>

        <section className="section band" id="como-funciona">
          <div className="wrap">
            <div className="section-head">
              <p className="section-pill"><GoldStar size={14} />Cómo funciona</p>
              <h2>Tres pasos y listo.</h2>
            </div>
            <ol className="steps">
              {STEPS.map((step, index) => (
                <li key={step.title}>
                  <span className="step-num">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="beneficios">
          <div className="wrap">
            <div className="section-head">
              <p className="section-pill"><GoldStar size={14} />Beneficios</p>
              <h2>Más visitas, menos papel.</h2>
            </div>
            <ul className="benefits">
              {BENEFITS.map((benefit) => (
                <li key={benefit.title}>
                  <span className="benefit-icon"><BenefitIcon name={benefit.icon} /></span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section examples-section" id="ejemplos">
          <div className="wrap">
            <div className="section-head">
              <p className="section-pill"><GoldStar size={14} />Ejemplos</p>
              <h2>Una tarjeta para cada negocio.</h2>
            </div>
            <ul className="examples">
              {EXAMPLES.map((card) => (
                <li key={card.name} className={`pass-card ${card.theme}`}>
                  <h3>{card.name}</h3>
                  <p className="sr-only">{card.filled} de {card.total} sellos</p>
                  <Stamps total={card.total} filled={card.filled} />
                  <p className="pass-foot">
                    <span>{card.reward}</span>
                    <span className="counter">{card.filled}/{card.total}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PresaleForm />

        <section className="section cta-section" aria-labelledby="cierre">
          <div className="wrap">
            <div className="cta">
              <h2 id="cierre">¿Listo para que tus clientes regresen?</h2>
              <p>La consulta es gratis. Te hacemos tu tarjeta personalizada.</p>
              <a className="btn btn-light" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default App
