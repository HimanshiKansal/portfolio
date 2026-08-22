import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { profiles } from '../../data/content'
import { ProfileIconGlyph } from './ProfileIcons'
import type { SectionKey } from '../../lib/useAppRoute'
import { usePrefersReducedMotion } from '../../lib/useReducedMotion'

interface ProfilePickerProps {
  onSelect: (target: SectionKey) => void
  onSkip: () => void
}

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * A Netflix-"who's watching"-style profile picker, repurposed: each
 * "profile" is a destination in the portfolio rather than a person.
 */
export function ProfilePicker({ onSelect, onSkip }: ProfilePickerProps) {
  const reducedMotion = usePrefersReducedMotion()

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
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(55% 45% at 50% 40%, rgba(139,124,246,0.10), transparent 70%)' }}
      />

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
        className="relative mb-3 font-body text-xs font-semibold tracking-[0.35em] text-violet uppercase"
      >
        One Portfolio, A Few Ways In
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.18 }}
        className="relative mb-14 text-balance text-center font-display text-4xl font-medium text-off-white sm:text-5xl"
      >
        Where would you like to start?
      </motion.h1>

      <div className="relative flex flex-wrap items-start justify-center gap-x-8 gap-y-10 sm:gap-x-12">
        {profiles.map((p, i) => (
          <motion.button
            key={p.id}
            onClick={() => onSelect(p.target)}
            data-cursor="view"
            initial={reducedMotion ? undefined : { opacity: 0, y: 22 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.28 + i * 0.08 }}
            whileHover={{ y: -4 }}
            className="group flex w-24 flex-col items-center gap-3 sm:w-28"
            aria-label={`Go to ${p.label} — ${p.description}`}
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-2xl border border-line bg-charcoal text-mist ring-2 ring-transparent transition-all duration-300 group-hover:border-off-white group-hover:text-off-white group-hover:ring-off-white group-focus-visible:border-off-white group-focus-visible:text-off-white group-focus-visible:ring-off-white sm:h-24 sm:w-24">
              <ProfileIconGlyph icon={p.icon} />
            </span>
            <span className="font-body text-sm font-medium text-mist transition-colors group-hover:text-off-white group-focus-visible:text-off-white">
              {p.label}
            </span>
          </motion.button>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        onClick={onSkip}
        data-cursor="link"
        className="relative mt-16 font-body text-xs font-semibold tracking-[0.2em] text-smoke uppercase transition-colors hover:text-off-white"
      >
        Skip — go to the homepage
      </motion.button>
    </motion.div>
  )
}
