import { useEffect, useRef } from 'react'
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
const BASE_RATE = 1
const CRAWL_RATE = 0.08
const EASE_MS = 1200
const HOVER_QUERY = '(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)'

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

function getMarqueeAnimation(track) {
  return track.getAnimations().find((animation) => animation.animationName === 'marquee-scroll')
    || track.getAnimations()[0]
    || null
}

export default function Marquee() {
  const rootRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const track = trackRef.current
    if (!root || !track) return undefined

    const hoverMedia = window.matchMedia(HOVER_QUERY)
    let frame = 0
    let lastTime = 0
    let rate = BASE_RATE
    let target = BASE_RATE
    let hovering = false

    const applyRate = (animation) => {
      if (animation) animation.playbackRate = rate
    }

    const tick = (now) => {
      const animation = getMarqueeAnimation(track)
      const dt = lastTime ? now - lastTime : 16
      lastTime = now
      const tau = EASE_MS / 3
      const alpha = 1 - Math.exp(-dt / tau)
      rate += (target - rate) * alpha
      if (Math.abs(target - rate) < 0.001) rate = target
      applyRate(animation)
      if (rate !== target) {
        frame = window.requestAnimationFrame(tick)
      } else {
        frame = 0
        lastTime = 0
      }
    }

    const startEase = () => {
      if (!frame) {
        lastTime = 0
        frame = window.requestAnimationFrame(tick)
      }
    }

    const setHovering = (next) => {
      hovering = next && hoverMedia.matches
      target = hovering ? CRAWL_RATE : BASE_RATE
      startEase()
    }

    const onEnter = () => setHovering(true)
    const onLeave = () => setHovering(false)
    const onMedia = () => {
      if (!hoverMedia.matches) setHovering(false)
    }

    root.addEventListener('pointerenter', onEnter)
    root.addEventListener('pointerleave', onLeave)
    hoverMedia.addEventListener('change', onMedia)

    return () => {
      root.removeEventListener('pointerenter', onEnter)
      root.removeEventListener('pointerleave', onLeave)
      hoverMedia.removeEventListener('change', onMedia)
      if (frame) window.cancelAnimationFrame(frame)
      const animation = getMarqueeAnimation(track)
      if (animation) animation.playbackRate = BASE_RATE
    }
  }, [])

  return (
    <div className="marquee" ref={rootRef}>
      <div className="marquee-track" ref={trackRef}>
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
