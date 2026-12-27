import { forwardRef, useEffect } from 'react'
import { calendlyEmbedUrl } from './calendly.js'

const CalendlyFrame = forwardRef(function CalendlyFrame(
  { title = 'Agenda tu demo personalizada', onHeight, style },
  ref,
) {
  useEffect(() => {
    if (!onHeight) return undefined

    function onMessage(event) {
      if (event.origin !== 'https://calendly.com') return
      const frame = typeof ref === 'object' ? ref?.current : null
      if (frame && event.source !== frame.contentWindow) return
      if (event.data?.event !== 'calendly.page_height') return
      const next = Number.parseInt(event.data.payload?.height, 10)
      if (Number.isFinite(next) && next >= 400) onHeight(next)
    }

    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [onHeight, ref])

  return (
    <iframe
      ref={ref}
      className="ms-calendly-frame"
      src={calendlyEmbedUrl()}
      title={title}
      style={style}
    />
  )
})

export default CalendlyFrame
