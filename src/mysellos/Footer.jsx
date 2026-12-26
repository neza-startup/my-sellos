import BrandLockup from './BrandLockup.jsx'
import { ArrowUpRight, FaBrand } from './icons.jsx'

const PRODUCT_LINKS = [
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#ejemplos', label: 'Ejemplos' },
  { href: '#preventa', label: 'Preventa' },
]

const CONTACT_LINKS = [
  {
    href: 'https://www.google.com/maps/search/?api=1&query=Cuernavaca+y+CDMX%2C+M%C3%A9xico',
    label: 'Cuernavaca y CDMX, México',
    icon: '/mysellos/icon-pin.svg',
    external: true,
  },
  {
    href: 'tel:+527774447232',
    label: '+52 777 444 7232',
    icon: '/mysellos/icon-phone.svg',
  },
  {
    href: 'mailto:contact@nezastartup.com',
    label: 'contact@nezastartup.com',
    icon: '/mysellos/icon-mail.svg',
  },
  {
    href: 'https://www.nezastartup.com',
    label: 'nezastartup.com',
    icon: '/mysellos/icon-globe.svg',
    external: true,
  },
]

const SOCIAL_LINKS = [
  {
    href: 'https://www.instagram.com/neza.startup',
    label: '@neza.startup',
    name: 'instagram',
  },
  {
    href: 'https://www.facebook.com/neza.startup',
    label: '/neza.startup',
    name: 'facebook',
  },
  {
    href: 'https://wa.me/527774447232',
    label: '+52 777 444 7232',
    name: 'whatsapp',
  },
]

function ExternalAttrs({ external }) {
  return external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}

function ContactRow({ item }) {
  return (
    <a className="footer-contact" href={item.href} {...ExternalAttrs({ external: item.external })}>
      <img src={item.icon} alt="" width="15" height="15" />
      <span>{item.label}</span>
      <ArrowUpRight />
    </a>
  )
}

function SocialRow({ item }) {
  return (
    <a className="footer-social" href={item.href} target="_blank" rel="noopener noreferrer">
      <span className="footer-social-btn">
        <FaBrand name={item.name} size={15} />
      </span>
      <span>{item.label}</span>
      <ArrowUpRight />
    </a>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-desktop">
        <div className="footer-desktop-inner">
          <div className="footer-columns">
            <div className="footer-brand-col">
              <BrandLockup />
              <p className="footer-tagline">Haz que tus clientes regresen.</p>
              <a className="footer-site" href="https://mysellos.nezastartup.com">mysellos.nezastartup.com</a>
            </div>
            <nav className="footer-product" aria-label="Producto">
              <p className="footer-heading">Producto</p>
              {PRODUCT_LINKS.map((item) => (
                <a key={item.href} href={item.href}>{item.label}</a>
              ))}
            </nav>
            <div className="footer-neza">
              <p className="footer-heading">Neza Startup</p>
              <div className="footer-contact-list">
                {CONTACT_LINKS.map((item) => (
                  <ContactRow key={item.label} item={item} />
                ))}
              </div>
              <div className="footer-social-list">
                {SOCIAL_LINKS.map((item) => (
                  <SocialRow key={item.name} item={item} />
                ))}
              </div>
            </div>
          </div>
          <div className="footer-divider" />
          <p className="footer-copy">© 2026 mySellos by Neza Startup. All rights reserved.</p>
        </div>
      </div>

      <div className="footer-mobile">
        <BrandLockup />
        <p className="footer-tagline">Haz que tus clientes regresen.</p>
        <a className="footer-site" href="https://mysellos.nezastartup.com">mysellos.nezastartup.com</a>
        <nav className="footer-product-mobile" aria-label="Producto">
          <p className="footer-heading">Producto</p>
          <div className="footer-product-rows">
            <div className="footer-product-row">
              <a href="#como-funciona">Cómo funciona</a>
              <a href="#beneficios">Beneficios</a>
            </div>
            <div className="footer-product-row">
              <a href="#ejemplos">Ejemplos</a>
              <a href="#preventa">Preventa</a>
            </div>
          </div>
        </nav>
        <div className="footer-neza-mobile">
          <p className="footer-heading">Neza Startup</p>
          <div className="footer-contact-list">
            {CONTACT_LINKS.map((item) => (
              <ContactRow key={item.label} item={item} />
            ))}
          </div>
        </div>
        <div className="footer-social-icons">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.name}
              className="footer-social-btn footer-social-btn-lg"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
            >
              <FaBrand name={item.name} size={18} />
            </a>
          ))}
        </div>
        <div className="footer-divider" />
        <p className="footer-copy">© 2026 mySellos by Neza Startup. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
