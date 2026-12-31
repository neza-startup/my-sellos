import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faApple, faGoogle } from '@fortawesome/free-brands-svg-icons'
import {
  faBell,
  faChartSimple,
  faGift,
  faMobileScreenButton,
  faPalette,
  faQrcode,
  faStamp,
  faUsers,
} from '@fortawesome/free-solid-svg-icons'

const ITEMS = [
  { name: 'Tarjeta de sellos digital', icon: faStamp },
  { name: 'Apple Wallet', icon: faApple },
  { name: 'Google Wallet', icon: faGoogle },
  { name: 'Código QR', icon: faQrcode },
  { name: 'Recompensas', icon: faGift },
  { name: 'Clientes frecuentes', icon: faUsers },
  { name: 'Sin app que descargar', icon: faMobileScreenButton },
  { name: 'Personalizada con tu marca', icon: faPalette },
  { name: 'Estadísticas', icon: faChartSimple },
  { name: 'Notificaciones', icon: faBell },
]

const COPIES = 4

function MarqueeItems() {
  return ITEMS.map((item) => (
    <div className="marquee-item" key={item.name}>
      <span className="marquee-icon" aria-hidden="true">
        <FontAwesomeIcon icon={item.icon} />
      </span>
      <p>{item.name}</p>
    </div>
  ))
}

export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {Array.from({ length: COPIES }, (_, copy) => (
          <div
            className="marquee-group"
            key={copy}
            aria-hidden={copy === 0 ? undefined : true}
          >
            <MarqueeItems />
          </div>
        ))}
      </div>
      <div className="marquee-fade marquee-fade-left" aria-hidden="true" />
      <div className="marquee-fade marquee-fade-right" aria-hidden="true" />
    </div>
  )
}
