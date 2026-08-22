import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ParticleField } from '../effects/ParticleField'
import { profile } from '../../data/content'
import { usePrefersReducedMotion } from '../../lib/useReducedMotion'

type Phase = 'ambient' | 'name' | 'subtitle' | 'premiere' | 'exit'

const EASE = [0.16, 1, 0.3, 1] as const

interface IntroProps {
  onComplete: () => void
}

export function Intro({ onComplete }: IntroProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [phase, setPhase] = useState<Phase>('ambient')
  const [skipVisible, setSkipVisible] = useState(false)
  const timers = useRef<number[]>([])
  const finished = useRef(false)

  function finish() {
    if (finished.current) return
    finished.current = true
    timers.current.forEach((t) => window.clearTimeout(t))
    onComplete()
  }

  useEffect(() => {
    if (reducedMotion) {
      finish()
      return
    }

    const activeTimers = timers.current
    const schedule = (fn: () => void, ms: number) => {
      activeTimers.push(window.setTimeout(fn, ms))
    }

    schedule(() => setPhase('name'), 500)
    schedule(() => setSkipVisible(true), 900)
    schedule(() => setPhase('subtitle'), 1700)
    schedule(() => setPhase('premiere'), 3000)
    schedule(() => setPhase('exit'), 4300)
    schedule(finish, 5000)

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' || e.key === 'Enter') finish()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      activeTimers.forEach((t) => window.clearTimeout(t))
      window.removeEventListener('keydown', onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion])

  if (reducedMotion) return null

  const [first, last] = profile.nameParts

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-void"
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 'exit' ? 0 : 1 }}
      transition={{ duration: 0.7, ease: EASE }}
      role="dialog"
      aria-label="Intro sequence"
      aria-live="polite"
    >
      <ParticleField className="absolute inset-0 h-full w-full opacity-40" />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 45%, rgba(139,124,246,0.10), transparent 70%)',
        }}
      />

      <div className="relative flex flex-col items-center px-6 text-center">
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: phase === 'ambient' ? '100%' : '0%' }}
            transition={{ duration: 1, ease: EASE }}
            className="font-display text-[13vw] font-medium leading-[0.95] tracking-[-0.02em] text-off-white sm:text-[9vw] md:text-[7vw]"
          >
            {first}
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: phase === 'ambient' ? '100%' : '0%' }}
            transition={{ duration: 1, ease: EASE, delay: 0.08 }}
            className="font-display text-[13vw] font-medium leading-[0.95] tracking-[-0.02em] text-off-white sm:text-[9vw] md:text-[7vw]"
          >
            {last}
          </motion.h1>
        </div>

        <AnimatePresence>
          {(phase === 'subtitle' || phase === 'premiere') && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="mt-6 font-body text-sm font-medium tracking-[0.25em] text-mist uppercase sm:text-base"
            >
              {profile.tagline}
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {phase === 'premiere' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-10 flex items-center gap-4"
            >
              <span className="h-px w-8 bg-line" />
              <span className="flex items-center gap-2 font-body text-[11px] font-semibold tracking-[0.35em] text-violet uppercase">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-violet" />
                </span>
                Now Streaming
              </span>
              <span className="h-px w-8 bg-line" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {skipVisible && phase !== 'exit' && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={finish}
            className="group absolute bottom-8 right-6 flex items-center gap-2 font-body text-xs font-semibold tracking-[0.2em] text-mist uppercase transition-colors hover:text-off-white sm:bottom-10 sm:right-10"
          >
            Skip Intro
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-line transition-colors group-hover:border-off-white">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
