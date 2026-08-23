import { useEffect } from 'react'
import { usePrefersReducedMotion } from '../../lib/useReducedMotion'

/**
 * A soft light that follows the pointer across the whole site — cheap
 * (CSS custom properties updated once per frame, no React re-renders) and
 * the kind of quiet "the page is alive" detail that separates a cinematic
 * product surface from a flat one. Disabled for touch and reduced-motion.
 */
export function SpotlightGlow() {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!isFinePointer || reducedMotion) return

    let frame = 0
    let x = window.innerWidth / 2
    let y = window.innerHeight / 3

    function apply() {
      document.documentElement.style.setProperty('--spot-x', `${x}px`)
      document.documentElement.style.setProperty('--spot-y', `${y}px`)
      frame = 0
    }

    function onMove(e: PointerEvent) {
      x = e.clientX
      y = e.clientY
      if (!frame) frame = requestAnimationFrame(apply)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [reducedMotion])

  if (reducedMotion) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[6] hidden sm:block"
      style={{
        background:
          'radial-gradient(520px circle at var(--spot-x, 50vw) var(--spot-y, 30vh), rgba(139,123,255,0.05), transparent 60%)',
      }}
    />
  )
}
