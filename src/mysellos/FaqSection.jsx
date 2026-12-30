import { useId, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMinus, faPlus } from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { GoldStar } from './icons.jsx'
import { CONTACT_WHATSAPP_URL } from './contact.js'

const FAQS = [
  {
    q: '¿Qué es mySellos?',
    a: 'Es una tarjeta de lealtad digital para cafeterías, taquerías, panaderías, barberías, restaurantes y negocios locales. Tus clientes juntan sellos desde su celular y tú ves quién regresa y cuándo. Todo personalizado con tu marca.',
  },
  {
    q: '¿Cómo funciona?',
    a: 'En tres pasos: tu cliente escanea el QR en tu mostrador, sin descargar nada. Cada compra suma un sello en su tarjeta digital, directo en su celular, y al completar la tarjeta recibe su recompensa y regresa por más.',
  },
  {
    q: '¿La tarjeta es personalizada?',
    a: 'Sí. Los colores, el logo y los premios se personalizan para tu negocio, y te hacemos tu tarjeta personalizada.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'El precio regular es de $229 MXN al mes. Si tienes dudas sobre el precio, escríbenos y te ayudamos.',
  },
  {
    q: '¿Qué es la prueba gratis?',
    a: 'El botón "Prueba gratis" te lleva a la preventa. Ahí dejas tus datos y te escribimos por WhatsApp para armar tu tarjeta personalizada. La consulta es gratis y sin compromiso.',
  },
  {
    q: '¿Cómo aparto mi tarjeta en preventa?',
    a: 'Llena el formulario de preventa con tu negocio, tu nombre, tu teléfono y tu ciudad. Te escribimos por WhatsApp para armar tu tarjeta personalizada. Sin compromiso, te respondemos en menos de 24 horas.',
  },
  {
    q: '¿Dónde están?',
    a: 'Estamos en Cuernavaca y CDMX, México. Platícanos de tu negocio y nosotros te ayudamos.',
  },
]

export default function FaqSection() {
  const baseId = useId()
  const [open, setOpen] = useState(0)

  return (
    <section className="section faq-section" id="preguntas" aria-labelledby="preguntas-titulo">
      <div className="faq-inner">
        <div className="faq-head">
          <p className="section-pill"><GoldStar size={14} />Preguntas frecuentes</p>
          <h2 id="preguntas-titulo">Preguntas frecuentes</h2>
          <p className="faq-sub">Lo que más nos preguntan antes de armar tu tarjeta de lealtad.</p>
        </div>

        <div className="faq-list">
          {FAQS.map((item, index) => {
            const isOpen = open === index
            const questionId = `${baseId}-q-${index}`
            const answerId = `${baseId}-a-${index}`
            return (
              <article className={isOpen ? 'faq-item is-open' : 'faq-item'} key={item.q}>
                <h3>
                  <button
                    type="button"
                    className="faq-q"
                    id={questionId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpen(isOpen ? -1 : index)}
                  >
                    <span className="faq-q-text">{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      <FontAwesomeIcon icon={isOpen ? faMinus : faPlus} />
                    </span>
                  </button>
                </h3>
                <div
                  className="faq-a"
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-a-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="faq-cta">
          <p>¿Tienes otra duda?</p>
          <a
            className="faq-whatsapp"
            href={CONTACT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Escríbenos por WhatsApp
            <span className="faq-whatsapp-icon" aria-hidden="true">
              <FontAwesomeIcon icon={faWhatsapp} />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
