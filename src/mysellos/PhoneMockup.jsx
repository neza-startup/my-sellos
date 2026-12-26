const FILLED_STAMPS = 7
const TOTAL_STAMPS = 10

function StampStar({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10.003 2.55L12.337 7.633L17.837 8.217L13.753 11.967L14.92 17.467L10.003 14.717L5.087 17.467L6.253 11.967L2.17 8.217L7.67 7.633L10.003 2.55Z"
        fill="#EFBF04"
      />
    </svg>
  )
}

function WifiIcon() {
  return (
    <svg width="17" height="12" viewBox="0 0 17 12" fill="none" aria-hidden="true">
      <path d="M8.5 2.1C11.1 2.1 13.5 3.1 15.3 4.8L14 6.2C12.5172 4.7991 10.5391 4.04383 8.5 4.1C6.46088 4.04383 4.48279 4.7991 3 6.2L1.7 4.8C3.52734 3.04689 5.9678 2.07789 8.5 2.1Z" fill="#111111" />
      <path d="M8.5 5.6C10.1 5.6 11.6 6.2 12.7 7.3L11.3 8.7C10.9364 8.32502 10.5012 8.02688 10.0203 7.82328C9.53928 7.61969 9.0223 7.51477 8.5 7.51477C7.9777 7.51477 7.46072 7.61969 6.97974 7.82328C6.49876 8.02688 6.06357 8.32502 5.7 8.7L4.3 7.3C4.85351 6.75385 5.50951 6.32249 6.2303 6.03075C6.95109 5.739 7.72244 5.59261 8.5 5.6Z" fill="#111111" />
      <path d="M8.5 9.1C9.1 9.1 9.7 9.4 10.1 9.8L8.5 11.5L6.9 9.8C7.3 9.4 7.9 9.1 8.5 9.1Z" fill="#111111" />
    </svg>
  )
}

function Stamp({ filled }) {
  return (
    <span className={filled ? 'iphone-stamp filled' : 'iphone-stamp empty'}>
      {filled ? <StampStar /> : null}
    </span>
  )
}

export default function PhoneMockup() {
  return (
    <div className="phone-wrap">
      <div className="iphone-fit">
        <div
          className="iphone"
          role="img"
          aria-label="Tarjeta de lealtad digital de Café Luna en un iPhone, con 7 de 10 sellos"
        >
          <span className="iphone-btn iphone-btn-action" aria-hidden="true" />
          <span className="iphone-btn iphone-btn-vol-up" aria-hidden="true" />
          <span className="iphone-btn iphone-btn-vol-down" aria-hidden="true" />
          <span className="iphone-btn iphone-btn-side" aria-hidden="true" />
          <div className="iphone-frame" aria-hidden="true" />
          <div className="iphone-bezel">
            <div className="iphone-screen">
              <div className="iphone-status">
                <span className="iphone-time">9:41</span>
                <span className="iphone-status-icons">
                  <span className="iphone-signal" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                  </span>
                  <WifiIcon />
                  <span className="iphone-battery" aria-hidden="true">
                    <span className="iphone-battery-body">
                      <span className="iphone-battery-level" />
                    </span>
                    <span className="iphone-battery-tip" />
                  </span>
                </span>
              </div>
              <div className="iphone-island" aria-hidden="true">
                <span className="iphone-camera" />
                <span className="iphone-lens" />
              </div>
              <p className="iphone-hello">Hola, Ana</p>
              <p className="iphone-title">Tu tarjeta</p>
              <div className="iphone-pass">
                <div className="iphone-pass-sheen" aria-hidden="true" />
                <div className="iphone-pass-top">
                  <p className="iphone-pass-name">Café Luna</p>
                  <span className="iphone-pass-count">7 / 10</span>
                </div>
                <div className="iphone-stamps" aria-hidden="true">
                  {Array.from({ length: TOTAL_STAMPS }, (_, index) => (
                    <Stamp key={index} filled={index < FILLED_STAMPS} />
                  ))}
                </div>
                <p className="iphone-pass-note">¡3 sellos más y tu café es gratis!</p>
              </div>
              <div className="iphone-qr-card">
                <span className="iphone-qr-box">
                  <img src="/mysellos/hero-qr.svg" width="62" height="62" alt="" />
                </span>
                <div className="iphone-qr-copy">
                  <p className="iphone-qr-title">Muestra tu QR</p>
                  <p className="iphone-qr-sub">y suma un sello en caja</p>
                </div>
              </div>
              <div className="iphone-reward">
                <span className="iphone-reward-badge" aria-hidden="true">
                  <StampStar />
                </span>
                <div className="iphone-reward-copy">
                  <p className="iphone-reward-title">Recompensa: café gratis</p>
                  <div className="iphone-reward-meter">
                    <span className="iphone-reward-track">
                      <span className="iphone-reward-fill" />
                    </span>
                    <span className="iphone-reward-count">7/10</span>
                  </div>
                </div>
              </div>
              <div className="iphone-home" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
