import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import {
  faArrowRight,
  faArrowsRotate,
  faBars,
  faBell,
  faBellConcierge,
  faBreadSlice,
  faChevronRight,
  faMobileScreenButton,
  faMugHot,
  faPalette,
  faPaperPlane,
  faScissors,
  faStore,
  faTag,
  faUserCheck,
  faUtensils,
  faWallet,
  faWandMagicSparkles,
  faXmark,
} from '@fortawesome/free-solid-svg-icons'

const STAR_PATH = 'M458.232 95.7345C485.651 92.1471 505.284 121.537 491.455 145.468L431.15 249.825C425.659 259.328 425.198 270.923 429.919 280.831L481.756 389.638C493.643 414.589 471.74 442.33 444.692 436.582L326.741 411.515C316 409.233 304.823 412.378 296.852 419.926L209.321 502.816C189.249 521.824 156.079 509.58 153.191 482.097L140.598 362.247C139.451 351.333 133.004 341.682 123.358 336.439L17.4236 278.862C-6.86883 265.658-5.46617 230.349 19.7971 219.112L129.965 170.107C139.997 165.645 147.19 156.535 149.198 145.746L171.259 27.2712C176.318.102915 210.354-9.47503 228.856 11.0633L309.536 100.627C316.883 108.782 327.776 112.803 338.664 111.379L458.232 95.7345Z'

export function GoldStar({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path fill="#EFBF04" stroke="#EFBF04" strokeWidth="1.75" strokeLinejoin="round" d="M7 1.45833L8.63333 5.01667L12.4833 5.425L9.625 8.05L10.4417 11.9L7 9.975L3.55833 11.9L4.375 8.05L1.51667 5.425L5.36667 5.01667L7 1.45833Z" />
    </svg>
  )
}

const CHIP_ICONS = {
  Cafetería: faMugHot,
  Taquería: faBellConcierge,
  Panadería: faBreadSlice,
  Barbería: faScissors,
  Restaurante: faUtensils,
  Estética: faWandMagicSparkles,
  Otro: faStore,
}

const BENEFIT_ICONS = {
  repeat: faArrowsRotate,
  tag: faTag,
  userCheck: faUserCheck,
  bell: faBell,
}

export function ChipIcon({ name }) {
  return <FontAwesomeIcon icon={CHIP_ICONS[name]} className="chip-fa" aria-hidden="true" />
}

export function BenefitIcon({ name }) {
  return <FontAwesomeIcon icon={BENEFIT_ICONS[name]} className="benefit-fa" aria-hidden="true" />
}

const HERO_POINT_ICONS = {
  phone: faMobileScreenButton,
  wallet: faWallet,
  palette: faPalette,
}

export function HeroPointIcon({ name }) {
  return <FontAwesomeIcon icon={HERO_POINT_ICONS[name]} className="hero-point-icon" aria-hidden="true" />
}

export function MenuToggleIcon({ open }) {
  return <FontAwesomeIcon icon={open ? faXmark : faBars} className="menu-fa" aria-hidden="true" />
}

export function NavChevronIcon() {
  return <FontAwesomeIcon icon={faChevronRight} className="nav-chevron" aria-hidden="true" />
}

export function DemoArrowIcon({ className = 'btn-nav-demo-arrow' }) {
  return <FontAwesomeIcon icon={faArrowRight} className={className} aria-hidden="true" />
}

export function HeroCtaArrow() {
  return (
    <svg className="hero-cta-arrow" viewBox="0 0 16 12" width="16" height="12" aria-hidden="true">
      <path
        d="M1.1 6h12.4M9.2 2.1 14.3 6 9.2 9.9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function PaperPlaneIcon({ className = 'presale-submit-icon' }) {
  return <FontAwesomeIcon icon={faPaperPlane} className={className} aria-hidden="true" />
}

export function WhatsAppIcon() {
  return <FontAwesomeIcon icon={faWhatsapp} className="wa-float-icon" aria-hidden="true" />
}

export function NezaStar({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 496 512" aria-hidden="true">
      <path fill="currentColor" d={STAR_PATH} />
    </svg>
  )
}

function Svg({ children, size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

const ICONS = {
  coffee: (
    <>
      <path d="M5 8h10v5.2A3.6 3.6 0 0 1 11.4 16.8h-2.8A3.6 3.6 0 0 1 5 13.2V8Z" />
      <path d="M15 9.4h1.7a2.1 2.1 0 0 1 0 4.2H15" />
      <path d="M8 4.6c.35.7.35 1.2 0 1.9M11.2 4.6c.35.7.35 1.2 0 1.9" />
    </>
  ),
  taco: (
    <>
      <path d="M3.8 11.2C5 6.6 8 4.2 12 4.2s7 2.4 8.2 7" />
      <path d="M3.2 11.6h17.6c-.5 2.8-2.3 4.9-4.6 6-1.5.7-3.1 1.1-4.2 1.1s-2.7-.4-4.2-1.1c-2.3-1.1-4.1-3.2-4.6-6Z" />
      <path d="M8 13.1c.8.6 1.7.8 2.5.3M12.4 13.3c.7.5 1.6.7 2.4.2" />
    </>
  ),
  bread: (
    <>
      <path d="M6.2 16.2c1.6-5.2 4.6-7.6 9.6-6.8 1.3.2 2.2.9 2.4 1.8.5 1.7-2 4.2-5.6 6.1-2.2 1.2-4.6 1.5-5.8.7-1.1-.7-1.4-1.5-.6-1.8Z" />
      <path d="M9.6 12.2c.7.5 1.1 1.2.7 2M12.6 11.3c.7.5 1 1.2.6 1.9" />
    </>
  ),
  scissors: (
    <>
      <circle cx="6.2" cy="6.4" r="2.2" />
      <circle cx="6.2" cy="17.6" r="2.2" />
      <path d="M8.1 7.6 20 17.2M8.1 16.4 20 6.8" />
    </>
  ),
  utensils: (
    <>
      <path d="M8 3.2v6.6" />
      <path d="M5.8 3.2V7c0 1.3.9 2.2 2.2 2.2S10.2 8.3 10.2 7V3.2" />
      <path d="M8 10.6V20.8" />
      <path d="M16.2 3.2c1.5 1.7 2.1 3.5 2.1 5.4 0 1.5-.8 2.5-2.1 2.8v9.4" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3.2 13.5 8.8 19.2 10.4 13.5 12 12 17.6 10.5 12 4.8 10.4 10.5 8.8 12 3.2Z" />
      <path d="M18 15.2l.55 1.45L20 17.2l-1.45.55L18 19.2l-.55-1.45L16 17.2l1.45-.55L18 15.2Z" />
    </>
  ),
  store: (
    <>
      <path d="M4 9.2 5.3 4.8h13.4L20 9.2" />
      <path d="M4 9.2h16v9.4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.2Z" />
      <path d="M9.2 19.6v-4.4h5.6v4.4" />
      <path d="M4 9.2c.7 1.2 1.9 1.9 3.2 1.9s2.5-.7 3.2-1.9c.7 1.2 1.9 1.9 3.2 1.9s2.5-.7 3.2-1.9" />
    </>
  ),
  repeat: (
    <>
      <path d="M4.2 12a7.4 7.4 0 0 1 12.4-5.5L19 8.2" />
      <path d="M19 4.4V8.2h-3.8" />
      <path d="M19.8 12a7.4 7.4 0 0 1-12.4 5.5L5 16" />
      <path d="M5 19.6V16h3.8" />
    </>
  ),
  tag: (
    <>
      <path d="M12.2 3.8 20 11.6a1.6 1.6 0 0 1 0 2.3l-6.1 6.1a1.6 1.6 0 0 1-2.3 0L3.8 12.2V3.8h8.4Z" />
      <path d="M8.2 8.2h.01" />
    </>
  ),
  eye: (
    <>
      <path d="M2.8 12S6.2 6.4 12 6.4 21.2 12 21.2 12 17.8 17.6 12 17.6 2.8 12 2.8 12Z" />
      <circle cx="12" cy="12" r="2.4" />
    </>
  ),
  bell: (
    <>
      <path d="M6 16.2h12l-1.2-2V11a4.8 4.8 0 0 0-9.6 0v3.2L6 16.2Z" />
      <path d="M10 16.2a2 2 0 0 0 4 0" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12M18 6 6 18" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="8.2" />
      <path d="m8.2 12.2 2.6 2.6 5-5.2" />
    </>
  ),
}

export function Icon({ name, size = 18 }) {
  return <Svg size={size}>{ICONS[name]}</Svg>
}

export function ArrowUpRight() {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" width="11" height="11">
      <path d="M3 9L9 3M4 3H9V8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const FA_BRANDS = {
  instagram: {
    viewBox: '0 0 448 512',
    path: 'M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 318.5 339 254.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z',
  },
  facebook: {
    viewBox: '0 0 512 512',
    path: 'M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.5 194.2 504.5V334.2H141.4V256h52.8V222.3c0-87.1 39.4-127.5 125-127.5 16.7 0 44.2 3.3 55.7 6.6V172c-9.3-1-25.7-1.5-35.7-1.5-51.1 0-70.8 19.4-70.8 69.7V256h104.1l-17.9 78.2H281.2v174.9C403.9 494.4 512 386.4 512 256z',
  },
  whatsapp: {
    viewBox: '0 0 448 512',
    path: 'M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 1-6.9-.5-9.7-1.5-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.3-6.9-.3-10.6-.3-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.4 53.3 22.1 56.9 2.7 3.7 38.1 58.1 92.3 79.5 12.9 5.1 23 7.4 30.8 9.5 13 3.3 24.8 2.8 34.1 1.7 10.4-1.2 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.4-2.5-5.1-3.9-10.6-6.7z',
  },
}

export function FaBrand({ name, size = 15 }) {
  const icon = FA_BRANDS[name]
  const padX = icon.viewBox === '0 0 448 512' ? 32 : 0
  return (
    <svg
      viewBox="0 0 512 512"
      preserveAspectRatio="xMidYMid meet"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <g transform={padX ? `translate(${padX} 0)` : undefined}>
        <path fill="#111111" d={icon.path} />
      </g>
    </svg>
  )
}

export function QrMark() {
  const cells = []
  const finder = (x, y, fx, fy) => {
    if (x < fx || y < fy || x >= fx + 7 || y >= fy + 7) return false
    const edge = x === fx || x === fx + 6 || y === fy || y === fy + 6
    const core = x >= fx + 2 && x <= fx + 4 && y >= fy + 2 && y <= fy + 4
    return edge || core
  }
  const quiet = (x, y) => (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)
  for (let y = 0; y < 21; y += 1) {
    for (let x = 0; x < 21; x += 1) {
      let marked
      if (quiet(x, y)) {
        marked = finder(x, y, 0, 0) || finder(x, y, 14, 0) || finder(x, y, 0, 14)
      } else if (y === 6 || x === 6) {
        marked = (x + y) % 2 === 0
      } else {
        const hash = (x * 17 + y * 13 + (x * y) % 7) % 11
        marked = hash < 5
      }
      if (marked) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)
    }
  }
  return (
    <svg className="qr" viewBox="0 0 21 21" aria-hidden="true">
      {cells}
    </svg>
  )
}
