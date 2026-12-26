function BrandLockup({ className = '' }) {
  return (
    <div className={`brand-lockup ${className}`.trim()}>
      <a className="brand-neza" href="https://www.nezastartup.com">
        <img src="/mysellos/icon-star-neza.svg" alt="" width="18" height="18" />
        <span>Neza</span>
      </a>
      <span className="brand-rule" aria-hidden="true" />
      <a className="brand-product" href="/">
        <img src="/mysellos/icon-b4b.svg" alt="" width="18" height="18" />
        <span>mySellos</span>
      </a>
    </div>
  )
}

export default BrandLockup
