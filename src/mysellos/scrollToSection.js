export function scrollToSection(href) {
  const target = document.querySelector(href)
  if (!target) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', href)
}

export function goToSection(event, href) {
  event.preventDefault()
  scrollToSection(href)
}
