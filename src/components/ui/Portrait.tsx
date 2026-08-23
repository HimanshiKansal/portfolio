import { useEffect, useId, useState } from 'react'
import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../../lib/useReducedMotion'

interface PortraitProps {
  src?: string
  alt: string
  /** Text that orbits the frame. Kept short — it repeats around a small circle.
   *  Only drawn at size="lg". */
  ringText?: string
  /** "lg" is the About anchor; "sm" is the inline hero avatar. */
  size?: 'sm' | 'lg'
  /** Two initials, shown if the photo file isn't there yet. */
  initials: string
  caption?: string
  className?: string
}

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * The portrait is meant to be a visual anchor, not a stock avatar: a circular
 * frame, an accent ring, and a slowly orbiting label around it.
 *
 * It degrades on purpose. If `src` is missing OR the file 404s, it falls back
 * to a designed monogram rather than a broken-image icon — so dropping the
 * real photo into public/ is the only step needed to switch it on, and the
 * layout looks deliberate either way.
 */
export function Portrait({ src, alt, ringText, initials, caption, size = 'lg', className = '' }: PortraitProps) {
  const [loaded, setLoaded] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const ringId = useId().replace(/:/g, '')

  /**
   * The photo is preflighted rather than rendered-then-caught. An <img> that
   * relies on onError can sit empty if it's lazy and never scrolled to, and
   * a dev server that answers a missing file with an SPA fallback returns
   * 200-with-HTML, not a 404. Decoding it here is the one check that covers
   * both: only a genuinely decodable image ever reaches the DOM.
   */
  useEffect(() => {
    if (!src) return
    let alive = true
    const probe = new Image()
    probe.onload = () => alive && setLoaded(true)
    probe.onerror = () => alive && setLoaded(false)
    probe.src = src
    return () => {
      alive = false
    }
  }, [src])

  const showPhoto = Boolean(src) && loaded
  const large = size === 'lg'

  return (
    <div className={`relative w-fit ${className}`}>
      <motion.div
        whileHover={reducedMotion ? undefined : { rotate: -1.5, y: large ? -4 : -2 }}
        transition={{ duration: 0.45, ease: EASE }}
        className={`relative ${large ? 'h-56 w-56 sm:h-64 sm:w-64' : 'h-12 w-12 sm:h-14 sm:w-14'}`}
      >
        {/* orbiting label — the large treatment only; it would be illegible at avatar size */}
        {large && ringText && (
          <svg
            viewBox="0 0 100 100"
            className="pointer-events-none absolute inset-[-13%] h-[126%] w-[126%] animate-orbit"
            aria-hidden="true"
          >
            <defs>
              <path id={`ring-${ringId}`} d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" fill="none" />
            </defs>
            <text
              style={{ fill: 'var(--color-smoke)', fontSize: 5.6, letterSpacing: '0.3em', fontWeight: 600 }}
              className="font-body uppercase"
            >
              <textPath href={`#ring-${ringId}`}>{ringText}</textPath>
            </text>
          </svg>
        )}

        {/* accent ring behind the frame */}
        <span
          className="absolute inset-0 rounded-full opacity-70"
          style={{ background: 'conic-gradient(from 210deg, #8b7bff, #4fb3e8, #f2778f, #8b7bff)' }}
          aria-hidden="true"
        />

        {/* the frame itself */}
        <span className={`absolute overflow-hidden rounded-full bg-void-2 ${large ? 'inset-[3px]' : 'inset-[2px]'}`}>
          {showPhoto ? (
            <img src={src} alt={alt} width={512} height={512} decoding="async" className="h-full w-full object-cover" />
          ) : (
            <span
              className="flex h-full w-full items-center justify-center"
              style={{ background: 'radial-gradient(120% 120% at 30% 20%, rgba(139,123,255,0.16), rgba(47,143,196,0.10) 55%, transparent 78%)' }}
            >
              <span
                className={`font-display font-medium tracking-[-0.03em] text-off-white/85 ${
                  large ? 'text-6xl sm:text-7xl' : 'text-sm sm:text-base'
                }`}
              >
                {initials}
              </span>
            </span>
          )}
        </span>

        {/* soft grounding shadow */}
        {large && (
          <span
            className="pointer-events-none absolute -bottom-4 left-1/2 h-6 w-3/4 -translate-x-1/2 rounded-[50%] blur-xl"
            style={{ background: 'rgba(139,123,255,0.28)' }}
            aria-hidden="true"
          />
        )}
      </motion.div>

      {large && caption && (
        <span className="mt-6 flex items-center justify-center gap-2 font-body text-[10px] font-semibold tracking-[0.2em] text-smoke uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-ice" />
          {caption}
        </span>
      )}
    </div>
  )
}
