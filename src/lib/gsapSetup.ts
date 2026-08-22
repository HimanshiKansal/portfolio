let cached: Promise<{ gsap: typeof import('gsap').default; ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger }> | null =
  null

/**
 * Lazily loads GSAP + ScrollTrigger as a separate chunk (they're only
 * needed for the hero's scroll parallax) and registers the plugin once.
 */
export function ensureGsap() {
  if (!cached) {
    cached = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([gsapModule, stModule]) => {
      const gsap = gsapModule.default
      const { ScrollTrigger } = stModule
      gsap.registerPlugin(ScrollTrigger)
      return { gsap, ScrollTrigger }
    })
  }
  return cached
}
