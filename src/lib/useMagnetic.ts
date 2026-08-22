import { useRef } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'
import { usePrefersReducedMotion } from './useReducedMotion'

/**
 * Magnetic-hover behaviour: the element eases toward the pointer while
 * hovered, and springs back to rest on leave. No-ops for touch input and
 * reduced-motion visitors.
 */
export function useMagnetic(strength = 0.35) {
  const ref = useRef<HTMLElement | null>(null)
  const reducedMotion = usePrefersReducedMotion()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 })

  function onPointerMove(e: React.PointerEvent) {
    if (reducedMotion || e.pointerType === 'touch' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    x.set(relX * strength)
    y.set(relY * strength)
  }

  function onPointerLeave() {
    x.set(0)
    y.set(0)
  }

  return { ref, x: springX, y: springY, onPointerMove, onPointerLeave }
}
