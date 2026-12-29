import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRight,
  faCalendar,
  faEnvelope,
  faGlobe,
  faLink,
  faLocationDot,
  faPhone,
} from '@fortawesome/free-solid-svg-icons'
import {
  faFacebook,
  faInstagram,
  faWhatsapp,
} from '@fortawesome/free-brands-svg-icons'
import {
  CONTACT_MAPS_URL,
  CONTACT_SECTION_ID,
  CONTACT_WHATSAPP_URL,
  EMAIL_LABEL,
  EMAIL_MAILTO,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  LINK_IN_BIO_URL,
  NEZA_HOST,
  NEZA_URL,
  PHONE_LABEL,
  PHONE_TEL,
} from './contact.js'
import ExternalArrow from './ExternalArrow.jsx'
import { goToSection } from './scrollToSection.js'

const CHANNELS = [
  {
    href: PHONE_TEL,
    icon: faPhone,
    tone: 'muted',
    desktop: PHONE_LABEL,
    mobile: 'Llamar',
    label: `Llamar al ${PHONE_LABEL}`,
  },
  {
    href: EMAIL_MAILTO,
    icon: faEnvelope,
    tone: 'muted',
    desktop: EMAIL_LABEL,
    mobile: 'Correo',
    label: `Escribir a ${EMAIL_LABEL}`,
  },
  {
    href: '#demo',
    icon: faCalendar,
    tone: 'muted',
    desktop: 'Agenda una llamada',
    mobile: 'Agendar',
    label: 'Agenda una llamada',
    internalArrow: true,
  },
  {
    href: CONTACT_WHATSAPP_URL,
    icon: faWhatsapp,
    tone: 'whatsapp',
    desktop: 'Escríbenos por WhatsApp',
    mobile: 'WhatsApp',
    label: 'Escríbenos por WhatsApp',
    external: true,
  },
  {
    href: INSTAGRAM_URL,
    icon: faInstagram,
    tone: 'instagram',
    desktop: '@neza.startup',
    mobile: 'Instagram',
    label: 'Instagram @neza.startup',
    external: true,
  },
  {
    href: FACEBOOK_URL,
    icon: faFacebook,
    tone: 'facebook',
    desktop: '/neza.startup',
    mobile: 'Facebook',
    label: 'Facebook /neza.startup',
    external: true,
  },
  {
    href: LINK_IN_BIO_URL,
    icon: faLink,
    tone: 'muted',
    desktop: 'nezastartup.com/link-in-bio',
    mobile: 'Link in bio',
    label: 'nezastartup.com/link-in-bio',
    external: true,
  },
  {
    href: NEZA_URL,
    icon: faGlobe,
    tone: 'muted',
    desktop: NEZA_HOST,
    mobile: 'Sitio web',
    label: NEZA_HOST,
    external: true,
  },
  {
    href: CONTACT_MAPS_URL,
    icon: faLocationDot,
    tone: 'location',
    desktop: 'Cuernavaca y CDMX, México',
    mobile: 'Ubicación',
    label: 'Cuernavaca y CDMX, México',
    external: true,
    location: true,
  },
]

function ChannelPill({ channel }) {
  return (
    <a
      className={channel.location ? 'ms-channels-pill ms-channels-pill-location' : 'ms-channels-pill'}
      href={channel.href}
      aria-label={channel.label}
      {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(channel.href.startsWith('#') ? { onClick: (event) => goToSection(event, channel.href) } : {})}
    >
      <span className={`ms-channels-icon ms-channels-icon-${channel.tone}`} aria-hidden="true">
        <FontAwesomeIcon icon={channel.icon} />
      </span>
      <span className="ms-channels-label">
        <span className="ms-channels-label-full">{channel.desktop}</span>
        <span className="ms-channels-label-short">{channel.mobile}</span>
      </span>
      {channel.internalArrow ? (
        <FontAwesomeIcon className="ms-channels-arrow-right" icon={faArrowRight} aria-hidden="true" />
      ) : (
        <ExternalArrow />
      )}
    </a>
  )
}

export default function ContactChannels() {
  return (
    <section className="section ms-channels" id={CONTACT_SECTION_ID} aria-labelledby="contacto-titulo">
      <div className="ms-channels-inner">
        <div className="section-head ms-channels-header">
          <h2 id="contacto-titulo">Contáctanos como prefieras</h2>
          <p className="section-sub">Platícanos de tu negocio, nosotros te ayudamos.</p>
        </div>
        <div className="ms-channels-grid">
          {CHANNELS.map((channel) => (
            <ChannelPill channel={channel} key={channel.href} />
          ))}
        </div>
      </div>
    </section>
  )
}
