import { useEffect } from 'react'
import Lenis from 'lenis'
import { usePrefersReducedMotion } from './useReducedMotion'
import { setLenisInstance } from './lenisStore'

/**
 * Sets up smooth-scroll site-wide. Disabled entirely when the visitor
 * prefers reduced motion, or while a full-screen overlay (intro / case
 * study) wants native scroll / no scroll instead.
 */
export function useLenis(enabled: boolean) {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (!enabled || reducedMotion) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    })
    setLenisInstance(lenis)

    let frame: number
    function raf(time: number) {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      setLenisInstance(null)
    }
  }, [enabled, reducedMotion])
}
