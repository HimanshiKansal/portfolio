import type Lenis from 'lenis'

let instance: Lenis | null = null

export function setLenisInstance(l: Lenis | null) {
  instance = l
}

/** Smoothly scrolls to a section id, routing through Lenis when active. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (instance) {
    instance.scrollTo(el, { offset: 0, duration: 1.3 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
