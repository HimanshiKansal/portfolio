import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { profiles, type ProfileOption } from '../../data/content'
import { ProfileIconGlyph } from './ProfileIcons'
import type { SectionKey } from '../../lib/useAppRoute'
import { hexToRgba } from '../../lib/color'
import { usePrefersReducedMotion } from '../../lib/useReducedMotion'

interface ProfilePickerProps {
  onSelect: (target: SectionKey) => void
  onSkip: () => void
}

const EASE = [0.16, 1, 0.3, 1] as const

function ProfileTile({ option, index, onSelect }: { option: ProfileOption; index: number; onSelect: (t: SectionKey) => void }) {
  const reducedMotion = usePrefersReducedMotion()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 220, damping: 18 })
  const rotateY = useSpring(ry, { stiffness: 220, damping: 18 })
  const glow = hexToRgba(option.accent, 0.35)
  const glowSoft = hexToRgba(option.accent, 0.16)

  function onMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (reducedMotion || e.pointerType === 'touch') return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    ry.set(px * 16)
    rx.set(-py * 16)
  }

  function onLeave() {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.button
      onClick={() => onSelect(option.target)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-cursor="view"
      initial={reducedMotion ? undefined : { opacity: 0, y: 22 }}
      animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE, delay: 0.25 + index * 0.08 }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.97 }}
      style={{ perspective: 700 }}
      className="group flex w-28 flex-col items-center gap-3 sm:w-32"
      aria-label={`Go to ${option.label} — ${option.description}`}
    >
      <motion.span
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28"
      >
        {/* colorful glow behind the tile, unique per destination */}
        <span
          className="absolute inset-[-30%] rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `radial-gradient(circle, ${glow}, transparent 70%)` }}
        />
        <span
          className="absolute inset-0 rounded-2xl opacity-60 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `radial-gradient(circle at 30% 20%, ${glowSoft}, transparent 65%)` }}
        />

        <span
          className="relative flex h-full w-full items-center justify-center rounded-2xl border-2 border-line bg-void-2 text-mist transition-colors duration-300 group-hover:border-[var(--tile-accent)] group-hover:text-off-white"
          style={{ '--tile-accent': option.accent } as React.CSSProperties}
        >
          <ProfileIconGlyph icon={option.icon} />
        </span>
      </motion.span>

      <span className="flex flex-col items-center gap-0.5">
        <span className="font-body text-sm font-semibold text-off-white">{option.label}</span>
        <span className="font-body text-[10px] tracking-wide text-smoke">{option.description}</span>
      </span>
    </motion.button>
  )
}

/**
 * The entry screen — pick a destination rather than scroll to find one.
 * The outer shell is deliberately NOT opacity-animated on entrance (see
 * Intro.tsx for why): if this fades in from transparent while Intro is
 * simultaneously fading out, the homepage bleeds through the gap between
 * them. It still fades out gracefully on exit, since that just reveals the
 * (already-correct) homepage underneath.
 */
export function ProfilePicker({ onSelect, onSkip }: ProfilePickerProps) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onSkip()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onSkip])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Choose where to start"
      className="fixed inset-0 z-[190] flex flex-col items-center justify-center overflow-hidden bg-void px-6"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(55% 45% at 50% 40%, rgba(139,123,255,0.07), transparent 70%)' }}
      />

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.05 }}
        className="relative mb-3 font-body text-xs font-semibold tracking-[0.35em] text-violet uppercase"
      >
        A Few Ways In
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE, delay: 0.1 }}
        className="relative mb-14 text-balance text-center font-display text-4xl font-medium text-off-white sm:text-5xl"
      >
        Where would you like to start?
      </motion.h1>

      <div className="relative flex flex-wrap items-start justify-center gap-x-8 gap-y-10 sm:gap-x-10">
        {profiles.map((option, i) => (
          <ProfileTile key={option.id} option={option} index={i} onSelect={onSelect} />
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        onClick={onSkip}
        data-cursor="link"
        className="relative mt-16 font-body text-xs font-semibold tracking-[0.2em] text-smoke uppercase transition-colors hover:text-off-white"
      >
        Skip — go to the homepage
      </motion.button>
    </motion.div>
  )
}
