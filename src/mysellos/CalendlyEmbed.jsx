import { useCallback, useEffect, useRef, useState } from 'react'
import CalendlyFrame from './CalendlyFrame.jsx'

export const CALENDLY_MIN_HEIGHT = 700
export const CALENDLY_MOBILE_MONTH_HEIGHT = 536
export const CALENDLY_MOBILE_MONTH_MAX = 640
export const CALENDLY_CARD_WIDTH = 680
export const CALENDLY_IFRAME_WIDTH = 1000
export const CALENDLY_CROP_X = (CALENDLY_IFRAME_WIDTH - CALENDLY_CARD_WIDTH) / 2
export const CALENDLY_CROP_Y = 66
export const CALENDLY_CROP_BOTTOM = 30
export const CALENDLY_CARD_HEIGHT = 602
export const CALENDLY_PAGE_HEIGHT = CALENDLY_CARD_HEIGHT + CALENDLY_CROP_Y + CALENDLY_CROP_BOTTOM

function useCompactMobile(enabled) {
  const [compact, setCompact] = useState(() => (
    enabled && typeof window !== 'undefined' && window.matchMedia('(max-width: 1079px)').matches
  ))

  useEffect(() => {
    if (!enabled) return undefined
    const media = window.matchMedia('(max-width: 1079px)')
    const sync = () => setCompact(media.matches)
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [enabled])

  return enabled && compact
}

export default function CalendlyEmbed({
  title,
  crop = false,
  minHeight = CALENDLY_MIN_HEIGHT,
  heightPad = 8,
  compactMobile = false,
}) {
  const frameRef = useRef(null)
  const compact = useCompactMobile(compactMobile && !crop)
  const [pageHeight, setPageHeight] = useState(() => {
    if (crop) return CALENDLY_PAGE_HEIGHT
    if (compactMobile && typeof window !== 'undefined' && window.matchMedia('(max-width: 1079px)').matches) {
      return CALENDLY_MOBILE_MONTH_HEIGHT
    }
    return minHeight
  })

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

  const monthView = compact && pageHeight <= CALENDLY_MOBILE_MONTH_MAX
  const height = monthView
    ? CALENDLY_MOBILE_MONTH_HEIGHT
    : Math.max(compact ? CALENDLY_MOBILE_MONTH_HEIGHT : minHeight, pageHeight + heightPad)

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
