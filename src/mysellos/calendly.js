export const CALENDLY_MEETING_URL =
  'https://calendly.com/neza-startup/meeting?hide_event_type_details=1&hide_gdpr_banner=1&background_color=ffffff&text_color=111827&primary_color=111827'

export const WHATSAPP_DEMO_URL = 'https://wa.me/527774447232'

export const NEZA_STAR_SRC = '/mysellos/icon-star-neza.svg'

export function calendlyEmbedUrl() {
  const url = new URL(CALENDLY_MEETING_URL)
  const domain = typeof window === 'undefined' ? 'localhost' : window.location.hostname || 'localhost'
  url.searchParams.set('embed_domain', domain)
  url.searchParams.set('embed_type', 'Inline')
  return url.toString()
}
