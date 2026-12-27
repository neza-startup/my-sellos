import { useCallback, useRef, useState } from 'react'
import CalendlyFrame from './CalendlyFrame.jsx'

export const CALENDLY_MIN_HEIGHT = 700
export const CALENDLY_CARD_WIDTH = 680
export const CALENDLY_IFRAME_WIDTH = 1000
export const CALENDLY_CROP_X = (CALENDLY_IFRAME_WIDTH - CALENDLY_CARD_WIDTH) / 2
export const CALENDLY_CROP_Y = 66
export const CALENDLY_CROP_BOTTOM = 30
export const CALENDLY_CARD_HEIGHT = 602
export const CALENDLY_PAGE_HEIGHT = CALENDLY_CARD_HEIGHT + CALENDLY_CROP_Y + CALENDLY_CROP_BOTTOM

export default function CalendlyEmbed({
  title,
  crop = false,
  minHeight = CALENDLY_MIN_HEIGHT,
  heightPad = 8,
}) {
  const frameRef = useRef(null)
  const [pageHeight, setPageHeight] = useState(crop ? CALENDLY_PAGE_HEIGHT : minHeight)

  const onHeight = useCallback((next) => {
    setPageHeight(next)
  }, [])

  if (crop) {
    const visibleHeight = Math.max(minHeight, pageHeight - CALENDLY_CROP_Y - CALENDLY_CROP_BOTTOM)
    return (
      <div className="ms-calendly-embed is-crop" style={{ height: visibleHeight }}>
        <CalendlyFrame
          ref={frameRef}
          title={title}
          onHeight={onHeight}
          style={{
            width: CALENDLY_IFRAME_WIDTH,
            height: Math.max(pageHeight, visibleHeight + CALENDLY_CROP_Y),
            top: -CALENDLY_CROP_Y,
            left: -CALENDLY_CROP_X,
          }}
        />
      </div>
    )
  }

  const height = Math.max(minHeight, pageHeight + heightPad)

  return (
    <div className="ms-calendly-embed" style={{ height }}>
      <CalendlyFrame
        ref={frameRef}
        title={title}
        onHeight={onHeight}
        style={{ height }}
      />
    </div>
  )
}
