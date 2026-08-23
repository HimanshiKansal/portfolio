import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../../data/content'
import { hexToRgba } from '../../lib/color'
import { usePrefersReducedMotion } from '../../lib/useReducedMotion'
import {
  PEAK_VOLUME,
  createIntroAudio,
  rampVolume,
  rememberSoundPref,
  soundEnabled,
  stopIntroAudio,
} from '../../lib/introSound'

interface IntroProps {
  onComplete: () => void
}

const EASE = [0.16, 1, 0.3, 1] as const

/** Geometric H monogram. Used as a MASK, not as artwork: the animated columns
 *  of light behind it BECOME the letter, rather than being drawn on top of it. */
const H_PATH = 'M40 20h32v56h56V20h32v160h-32v-56H72v56H40z'
const H_MASK = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cpath fill='%23fff' d='${H_PATH}'/%3E%3C/svg%3E")`

/** Her accents, ramped violet -> blue -> rose. Deliberately not Netflix red. */
const COLUMNS = ['#6f5ce8', '#7c6aef', '#7d78f0', '#5b8fd8', '#2f8fc4', '#4f9ec9', '#9b7fd4', '#c97ba4', '#e0728a']

const INK = '#08080a'
/** Matches --color-void exactly, so the hand-off to whatever mounts next is seamless. */
const EXIT_BG = '#0b0b0f'

type Beat = 'build' | 'sweep' | 'impact' | 'hold' | 'out' | 'wash'

const ORDER: Beat[] = ['build', 'sweep', 'impact', 'hold', 'out', 'wash']
const TIMELINE: [Beat, number][] = [
  ['sweep', 880],
  ['impact', 1140],
  ['hold', 1520],
  ['out', 2600],
  ['wash', 2860],
]
const DONE_AT = 3260

/**
 * A ~3.2s cinematic entry: columns of light rise into an H monogram, a
 * specular sweep crosses it, it lands on the beat, then the whole frame
 * washes from ink to ivory and hands off to whatever mounts next.
 *
 * The outer shell NEVER animates opacity. That's deliberate: if this faded
 * itself to transparent while the ProfilePicker faded itself in underneath,
 * there'd be a window where both are partially see-through and the homepage
 * would flash between them. Only the CONTENT animates; the backdrop stays
 * fully opaque and changes COLOUR instead, so the cut stays gapless.
 */
export function Intro({ onComplete }: IntroProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [beat, setBeat] = useState<Beat>('build')
  const [soundState, setSoundState] = useState<'on' | 'off' | 'blocked'>('off')
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const timers = useRef<number[]>([])
  const finished = useRef(false)

  const at = (b: Beat) => ORDER.indexOf(beat) >= ORDER.indexOf(b)

  const finish = useCallback(() => {
    if (finished.current) return
    finished.current = true
    timers.current.forEach((t) => window.clearTimeout(t))
    onComplete()
  }, [onComplete])

  /* ---- timeline ---- */
  useEffect(() => {
    if (reducedMotion) {
      finish()
      return
    }

    const active = timers.current
    TIMELINE.forEach(([next, ms]) => {
      active.push(window.setTimeout(() => setBeat(next), ms))
    })
    active.push(window.setTimeout(finish, DONE_AT))

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') finish()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      active.forEach((t) => window.clearTimeout(t))
      window.removeEventListener('keydown', onKey)
    }
  }, [reducedMotion, finish])

  /* ---- sound: try to play; if the autoplay policy blocks it, wait for a gesture ---- */
  useEffect(() => {
    if (reducedMotion || !soundEnabled()) return

    const audio = createIntroAudio()
    audioRef.current = audio
    let cancelled = false
    let cancelRamp: (() => void) | undefined

    audio
      .play()
      .then(() => {
        if (cancelled) return
        setSoundState('on')
        cancelRamp = rampVolume(audio, PEAK_VOLUME, 260)
      })
      .catch(() => {
        // Autoplay policy, not a real failure.
        if (!cancelled) setSoundState('blocked')
      })

    return () => {
      cancelled = true
      cancelRamp?.()
      stopIntroAudio(audio)
      audioRef.current = null
    }
  }, [reducedMotion])

  useEffect(() => {
    if (soundState !== 'blocked') return

    const start = () => {
      const audio = audioRef.current
      if (!audio) return
      audio
        .play()
        .then(() => {
          setSoundState('on')
          rampVolume(audio, PEAK_VOLUME, 200)
        })
        .catch(() => {})
    }

    window.addEventListener('pointerdown', start, { once: true })
    window.addEventListener('keydown', start, { once: true })
    return () => {
      window.removeEventListener('pointerdown', start)
      window.removeEventListener('keydown', start)
    }
  }, [soundState])

  /* ---- fade the jingle out with the visuals rather than cutting it dead ---- */
  useEffect(() => {
    if (ORDER.indexOf(beat) < ORDER.indexOf('out')) return
    const audio = audioRef.current
    if (!audio || audio.paused) return
    return rampVolume(audio, 0, 560)
  }, [beat])

  const toggleSound = useCallback(() => {
    const audio = audioRef.current
    if (soundState === 'on') {
      rememberSoundPref(false)
      setSoundState('off')
      audio?.pause()
      return
    }
    rememberSoundPref(true)
    const next = audio ?? createIntroAudio()
    audioRef.current = next
    next
      .play()
      .then(() => {
        setSoundState('on')
        rampVolume(next, PEAK_VOLUME, 200)
      })
      .catch(() => setSoundState('blocked'))
  }, [soundState])

  if (reducedMotion) return null

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden"
      initial={false}
      animate={{ backgroundColor: at('wash') ? EXIT_BG : INK }}
      transition={{ duration: 0.42, ease: 'easeInOut' }}
      role="dialog"
      aria-label="Intro sequence"
      aria-live="polite"
    >
      <motion.div
        animate={{ scale: at('out') ? 1.16 : 1, opacity: at('out') ? 0 : 1 }}
        transition={{ duration: at('out') ? 0.34 : 0.5, ease: EASE }}
        className="relative flex flex-col items-center"
      >
        <div className="relative h-[40vmin] max-h-[290px] w-[40vmin] max-w-[290px]">
          {/* ambient bloom behind the letter — unmasked, so it spills past the edges */}
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-45%] rounded-full blur-[70px]"
            style={{ background: 'radial-gradient(circle, rgba(139,123,255,0.55), transparent 68%)' }}
            animate={{ opacity: at('impact') ? 0.6 : 0.16, scale: at('impact') ? 1 : 0.82 }}
            transition={{ duration: 0.5, ease: EASE }}
          />

          {/* single-frame flash on the landing beat */}
          {beat === 'impact' && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-30%] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.55), transparent 62%)' }}
              initial={{ opacity: 0.8, scale: 0.72 }}
              animate={{ opacity: 0, scale: 1.3 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          )}

          {/* the letter itself: a mask over rising columns of light */}
          <motion.div
            initial={{ scale: 0.985 }}
            animate={{ scale: at('impact') ? 1 : 0.985 }}
            transition={{ type: 'spring', stiffness: 260, damping: 12, mass: 0.6 }}
            className="relative h-full w-full overflow-hidden"
            style={{
              maskImage: H_MASK,
              WebkitMaskImage: H_MASK,
              maskSize: '100% 100%',
              WebkitMaskSize: '100% 100%',
              maskRepeat: 'no-repeat',
              WebkitMaskRepeat: 'no-repeat',
            }}
          >
            <span className="absolute inset-0 bg-[#141419]" />

            {COLUMNS.map((color, i) => (
              <motion.span
                key={color + i}
                className="absolute inset-y-0 will-change-transform"
                style={{
                  left: `${(i * 100) / COLUMNS.length}%`,
                  width: `${100 / COLUMNS.length + 0.6}%`,
                  transformOrigin: 'bottom',
                  background: `linear-gradient(180deg, ${hexToRgba(color, 0.5)} 0%, ${color} 62%, ${hexToRgba(color, 0.92)} 100%)`,
                }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.62, ease: EASE, delay: 0.06 + i * 0.05 }}
              />
            ))}

            {/* specular sweep across the finished letter */}
            <motion.span
              aria-hidden="true"
              className="absolute inset-y-0 w-1/3"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)' }}
              initial={{ x: '-160%' }}
              animate={{ x: at('sweep') ? '360%' : '-160%' }}
              transition={{ duration: 0.72, ease: [0.4, 0, 0.2, 1] }}
            />
          </motion.div>
        </div>

        <motion.p
          animate={{ opacity: at('impact') ? 1 : 0, y: at('impact') ? 0 : 10 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mt-8 font-body text-[11px] font-semibold text-white/70 uppercase sm:text-xs"
          style={{ letterSpacing: '0.55em', textIndent: '0.55em' }}
        >
          {profile.nameParts.join(' ')}
        </motion.p>
      </motion.div>

      {/* ---- controls ---- */}
      <motion.div
        animate={{ opacity: at('sweep') && !at('out') ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-x-0 bottom-8 flex items-center justify-between px-6 sm:bottom-10 sm:px-10"
      >
        <button
          type="button"
          onClick={toggleSound}
          data-cursor="link"
          aria-label={soundState === 'on' ? 'Mute intro sound' : 'Play intro sound'}
          className="group flex items-center gap-2.5 font-body text-[11px] font-semibold tracking-[0.2em] text-white/45 uppercase transition-colors hover:text-white"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-white/60">
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2 5.2h2.4L7.6 2.4v9.2L4.4 8.8H2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
              {soundState === 'on' ? (
                <path d="M9.8 4.9a3.2 3.2 0 010 4.2M11.6 3.2a5.6 5.6 0 010 7.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              ) : (
                <path d="M9.8 5.2l3.2 3.6M13 5.2L9.8 8.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              )}
            </svg>
          </span>
          {soundState === 'blocked' ? 'Tap for sound' : soundState === 'on' ? 'Sound on' : 'Sound off'}
        </button>

        <button
          type="button"
          onClick={finish}
          data-cursor="link"
          className="group flex items-center gap-2.5 font-body text-[11px] font-semibold tracking-[0.2em] text-white/45 uppercase transition-colors hover:text-white"
        >
          Skip
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-white/60">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </span>
        </button>
      </motion.div>
    </motion.div>
  )
}
