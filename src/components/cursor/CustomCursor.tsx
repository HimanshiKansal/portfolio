import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { usePrefersReducedMotion } from '../../lib/useReducedMotion'

/**
 * Premium cursor-following highlight. Disabled outright for touch devices
 * and for visitors who prefer reduced motion — the site falls back to the
 * native cursor in both cases.
 */
export function CustomCursor() {
  const reducedMotion = usePrefersReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [variant, setVariant] = useState<'default' | 'link' | 'view'>('default')
  const [visible, setVisible] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 300, damping: 30, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 300, damping: 30, mass: 0.5 })

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!isFinePointer || reducedMotion) {
      document.documentElement.classList.remove('has-custom-cursor')
      return
    }
    document.documentElement.classList.add('has-custom-cursor')
    setEnabled(true)

    function onMove(e: PointerEvent) {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!visible) setVisible(true)
      const target = (e.target as HTMLElement)?.closest('[data-cursor]') as HTMLElement | null
      setVariant((target?.dataset.cursor as 'link' | 'view') || 'default')
    }
    function onLeave() {
      setVisible(false)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion])

  if (!enabled) return null

  const size = variant === 'view' ? 84 : variant === 'link' ? 52 : 16

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[999] mix-blend-difference"
      style={{
        x: ringX,
        y: ringY,
        translateX: '-50%',
        translateY: '-50%',
        opacity: visible ? 1 : 0,
      }}
      transition={{ opacity: { duration: 0.2 } }}
    >
      {/*
        These colours are deliberately LITERAL white and black, not palette
        tokens. `mix-blend-difference` computes |backdrop - source| on raw
        channel values, so only pure white inverts correctly on both surfaces:
        over the ivory page it resolves to near-black, and over the dark
        pockets (project cards, case-study hero) to near-white. Using a token
        here is what broke it — `off-white` flipped to dark ink with the light
        palette and the cursor came out as a washed-out grey disc. The label
        is black for the same reason: it has to punch through the white disc.
      */}
      <motion.div
        animate={{ width: size, height: size }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="flex items-center justify-center rounded-full border border-white bg-white"
      >
        {variant === 'view' && (
          <span className="font-body text-[10px] font-semibold tracking-[0.15em] text-black">VIEW</span>
        )}
      </motion.div>
    </motion.div>
  )
}
