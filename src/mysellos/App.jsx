import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import BrandLockup from './BrandLockup.jsx'
import ContactChannels from './ContactChannels.jsx'
import DemoModal from './DemoModal.jsx'
import DemoSection from './DemoSection.jsx'
import FaqSection from './FaqSection.jsx'
import Footer from './Footer.jsx'
import { BenefitIcon, DemoArrowIcon, GoldStar, HeroCtaArrow, HeroPointIcon, MenuToggleIcon, NavChevronIcon } from './icons.jsx'
import Marquee from './Marquee.jsx'
import PhoneMockup from './PhoneMockup.jsx'
import PresaleForm, { WHATSAPP_URL } from './PresaleForm.jsx'
import WhatsAppFloat from './WhatsAppFloat.jsx'

const NAV = [
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#ejemplos', label: 'Ejemplos' },
]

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

function Header({ onAgendarDemo }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const buttonRef = useRef(null)
  const firstLinkRef = useRef(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop
      setScrolled((prev) => (prev ? y > 12 : y > 24))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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

  const openDemo = (event) => {
    event.preventDefault()
    close()
    onAgendarDemo?.()
  }

  return (
    <>
      <div className={scrolled ? 'nav-blur is-visible' : 'nav-blur'} aria-hidden="true" />
      <header className={scrolled ? 'header is-scrolled' : 'header'} id="top">
        <div className="nav-shell">
          <div className="nav-pill">
            <div className="header-inner nav-inner">
              <BrandLockup />
              <span className="nav-spacer-left" aria-hidden="true" />
              <nav className={open ? 'nav open' : 'nav'} id="site-menu" aria-label="Secciones">
                {NAV.map((item, index) => (
                  <a key={item.href} href={item.href} onClick={close} ref={index === 0 ? firstLinkRef : undefined}>
                    {item.label}
                    <NavChevronIcon />
                  </a>
                ))}
                <div className="nav-demo-footer">
                  <p className="nav-demo-prompt">¿Tienes un negocio?</p>
                  <a className="nav-demo-link" href="#demo" onClick={openDemo}>
                    Agendar demo
                    <DemoArrowIcon className="nav-demo-arrow" />
                  </a>
                </div>
              </nav>
              <span className="nav-spacer-right" aria-hidden="true" />
              <div className="header-actions">
                <a className="btn btn-nav-demo" href="#demo" onClick={openDemo}>
                  Agendar demo
                  <DemoArrowIcon />
                </a>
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
          </div>
        </div>
      </header>
      {createPortal(
        <button
          type="button"
          className={open ? 'nav-backdrop is-visible' : 'nav-backdrop'}
          aria-label="Cerrar menú"
          aria-hidden={!open}
          tabIndex={open ? 0 : -1}
          onClick={close}
        />,
        document.body,
      )}
    </>
  )
}

function App() {
  const [demoOpen, setDemoOpen] = useState(false)
  const openDemo = useCallback(() => setDemoOpen(true), [])
  const closeDemo = useCallback(() => setDemoOpen(false), [])

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header onAgendarDemo={openDemo} />
      <main id="contenido">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">Tarjetas de lealtad digitales</p>
              <h1>Haz que tus <br className="hero-break" />clientes regresen.</h1>
              <p className="lede">Para cafeterías, taquerías, panaderías, barberías, restaurantes y negocios locales.</p>
              <p className="hero-body">Olvídate de las tarjetas de papel que se pierden. Tus clientes juntan sellos desde su celular y tú ves quién regresa y cuándo. Todo personalizado con tu marca.</p>
              <p className="hero-mobile-copy">Para cafeterías, taquerías, barberías<br />y negocios locales. Tus clientes juntan sellos<br />desde su celular y tú ves quién regresa.<br />Todo personalizado con tu marca.</p>
              <ul className="hero-points">
                <li>
                  <HeroPointIcon name="phone" />
                  <span className="hero-point-stack">Sin app<br />que descargar</span>
                  <span className="hero-point-inline">Sin app que descargar</span>
                </li>
                <li>
                  <HeroPointIcon name="wallet" />
                  <span className="hero-point-stack">Apple Wallet<br />y Google Wallet</span>
                  <span className="hero-point-inline">Apple Wallet y Google Wallet</span>
                </li>
                <li>
                  <HeroPointIcon name="palette" />
                  <span className="hero-point-stack">Tarjetas<br />personalizadas</span>
                  <span className="hero-point-inline">Tarjetas personalizadas</span>
                </li>
              </ul>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#preventa">Quiero mi tarjeta</a>
                <a className="btn btn-ghost" href="#como-funciona">Ver cómo funciona<HeroCtaArrow /></a>
              </div>
              <p className="fine">Sin app que descargar • Compatible con Apple Wallet y Google Wallet • Precio regular $229 MXN/mes</p>
            </div>
            <PhoneMockup />
          </div>
        </section>

        <Marquee />

        <section className="section band" id="como-funciona">
          <div className="wrap">
            <div className="section-head">
              <p className="section-pill"><GoldStar size={14} />Cómo funciona</p>
              <h2>Tres pasos y listo.</h2>
              <p className="section-sub">Escanean el QR, juntan sellos y ganan su premio en tu tarjeta personalizada.</p>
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
              <p className="section-sub">Premia a quienes regresan con una tarjeta personalizada en su celular.</p>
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
              <p className="section-sub">Tarjetas personalizadas con los colores, el logo y la recompensa de tu negocio.</p>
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

        <section className="section demo-section" id="demo">
          <DemoSection />
        </section>

        <PresaleForm />

        <ContactChannels />

        <FaqSection />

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
      <WhatsAppFloat />
      <DemoModal open={demoOpen} onClose={closeDemo} />
    </>
  )
}

export default App
