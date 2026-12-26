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

function StatusBarIcons() {
  return (
    <svg
      className="iphone-status-icons-svg"
      xmlns="http://www.w3.org/2000/svg"
      width="68"
      height="12"
      viewBox="0 0 57.713 10.184"
      fill="none"
      aria-hidden="true"
    >
      <g id="Señal celular" transform="translate(0.000 0.740)">
        <g clipPath="url(#clip_sig_dark)">
          <path d="M2.27509 5.802H1.25974C0.819138 5.802 0.461962 6.15918 0.461962 6.59978V7.90522C0.461962 8.34582 0.819138 8.703 1.25974 8.703H2.27509C2.71569 8.703 3.07286 8.34582 3.07286 7.90522V6.59978C3.07286 6.15918 2.71569 5.802 2.27509 5.802Z" fill="#111111" />
          <path d="M5.82881 3.98887H4.81346C4.37286 3.98887 4.01569 4.34605 4.01569 4.78665V7.90522C4.01569 8.34582 4.37286 8.703 4.81346 8.703H5.82881C6.26941 8.703 6.62659 8.34582 6.62659 7.90522V4.78665C6.62659 4.34605 6.26941 3.98887 5.82881 3.98887Z" fill="#111111" />
          <path d="M9.38254 2.17575H8.36719C7.92659 2.17575 7.56941 2.53293 7.56941 2.97352V7.90522C7.56941 8.34582 7.92659 8.703 8.36719 8.703H9.38254C9.82314 8.703 10.1803 8.34582 10.1803 7.90522V2.97352C10.1803 2.53293 9.82314 2.17575 9.38254 2.17575Z" fill="#111111" />
          <path d="M12.9363 -3.43323e-08H11.9209C11.4803 -3.43323e-08 11.1231 0.357176 11.1231 0.797775V7.90522C11.1231 8.34582 11.4803 8.703 11.9209 8.703H12.9363C13.3769 8.703 13.734 8.34582 13.734 7.90522V0.797775C13.734 0.357176 13.3769 -3.43323e-08 12.9363 -3.43323e-08Z" fill="#111111" />
        </g>
      </g>
      <g id="Wi-Fi" transform="translate(18.510 0.220)">
        <g clipPath="url(#clip_wifi_dark)">
          <path d="M0.34613 3.3071C2.01404 1.63919 4.27622 0.702171 6.635 0.702171C8.99378 0.702171 11.256 1.63919 12.9239 3.3071L11.8207 4.41024C11.1397 3.72922 10.3313 3.189 9.44151 2.82043C8.55174 2.45186 7.59809 2.26216 6.635 2.26216C5.67191 2.26216 4.71826 2.45186 3.82849 2.82043C2.93872 3.189 2.13026 3.72922 1.44928 4.41024L0.34613 3.3071Z" fill="#111111" strokeWidth="0.624128" strokeLinejoin="round" stroke="#111111" />
          <path d="M2.66321 5.62417C3.71662 4.57083 5.1453 3.97908 6.635 3.97908C8.1247 3.97908 9.55338 4.57083 10.6068 5.62417L9.55904 6.67193C9.17507 6.28789 8.71922 5.98326 8.21751 5.77542C7.7158 5.56757 7.17806 5.4606 6.635 5.4606C6.09194 5.4606 5.5542 5.56757 5.05249 5.77542C4.55078 5.98326 4.09493 6.28789 3.71096 6.67193L2.66321 5.62417Z" fill="#111111" strokeWidth="0.624128" strokeLinejoin="round" stroke="#111111" />
          <path d="M6.635 9.59597L4.92489 7.88586C5.37844 7.43232 5.99359 7.17752 6.635 7.17752C7.27641 7.17752 7.89156 7.43232 8.34511 7.88586L6.635 9.59597Z" fill="#111111" strokeWidth="0.624128" strokeLinejoin="round" stroke="#111111" />
        </g>
      </g>
      <g id="Batería" transform="translate(36.110 0.000)">
        <g clipPath="url(#clip_bat_dark)">
          <path d="M3.39852 0.391692H16.246C17.8901 0.391692 19.2229 1.72448 19.2229 3.36855V6.81545C19.2229 8.45952 17.8901 9.79231 16.246 9.79231H3.39852C1.75444 9.79231 0.421654 8.45952 0.421654 6.81545V3.36855C0.421654 1.72448 1.75444 0.391692 3.39852 0.391692Z" strokeWidth="0.783385" stroke="#111111" strokeOpacity="0.4" />
          <path d="M16.1677 1.56677H3.47685C2.43849 1.56677 1.59673 2.40853 1.59673 3.44689V6.73711C1.59673 7.77547 2.43849 8.61723 3.47685 8.61723H16.1677C17.206 8.61723 18.0478 7.77547 18.0478 6.73711V3.44689C18.0478 2.40853 17.206 1.56677 16.1677 1.56677Z" fill="#111111" />
          <path d="M20.398 3.60357V6.58043C21.0247 6.34541 21.573 5.71871 21.573 5.092C21.573 4.46529 21.0247 3.83858 20.398 3.60357Z" fill="#111111" fillOpacity="0.5" />
        </g>
      </g>
      <defs>
        <clipPath id="clip_sig_dark">
          <rect width="14.196" height="8.703" fill="white" />
        </clipPath>
        <clipPath id="clip_wifi_dark">
          <rect width="13.27" height="9.752" fill="white" />
        </clipPath>
        <clipPath id="clip_bat_dark">
          <rect width="21.603" height="10.184" fill="white" />
        </clipPath>
      </defs>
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
                  <StatusBarIcons />
                </span>
              </div>
              <div className="iphone-island" aria-hidden="true">
                <span className="iphone-camera" />
                <span className="iphone-lens" />
              </div>
              <p className="iphone-hello">Hola, Ana</p>
              <p className="iphone-title">Tu tarjeta</p>
              <div className="iphone-pass">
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
