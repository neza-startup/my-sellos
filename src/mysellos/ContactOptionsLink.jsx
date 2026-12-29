import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowDown } from '@fortawesome/free-solid-svg-icons'
import { CONTACT_SECTION_HREF } from './contact.js'
import { goToSection } from './scrollToSection.js'

export default function ContactOptionsLink() {
  return (
    <p className="ms-contact-options">
      <span>¿Prefieres otra forma de contactarnos?</span>
      <a
        className="ms-contact-options-link"
        href={CONTACT_SECTION_HREF}
        onClick={(event) => goToSection(event, CONTACT_SECTION_HREF)}
      >
        <span>Ver todas las opciones</span>
        <FontAwesomeIcon icon={faArrowDown} aria-hidden="true" />
      </a>
    </p>
  )
}
