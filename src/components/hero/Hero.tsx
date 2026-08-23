import { useLayoutEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ParticleField } from '../effects/ParticleField'
import { GridOverlay } from '../effects/GridOverlay'
import { TextReveal } from '../ui/TextReveal'
import { MagneticButton } from '../ui/MagneticButton'
import { Portrait } from '../ui/Portrait'
import { profile, stack } from '../../data/content'
import { ensureGsap } from '../../lib/gsapSetup'
import { usePrefersReducedMotion } from '../../lib/useReducedMotion'

interface HeroProps {
  onExploreWork: () => void
  onOpenContact: () => void
}

const EASE = [0.16, 1, 0.3, 1] as const
const BADGE_TECH = ['python', 'react', 'aiml'] as const

export function Hero({ onExploreWork, onOpenContact }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const bgLayerRef = useRef<HTMLDivElement | null>(null)
  const midLayerRef = useRef<HTMLDivElement | null>(null)
  const reducedMotion = usePrefersReducedMotion()

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const springX = useSpring(mx, { stiffness: 60, damping: 20 })
  const springY = useSpring(my, { stiffness: 60, damping: 20 })

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    let cancelled = false
    let ctx: ReturnType<typeof import('gsap').default.context> | undefined

    ensureGsap().then(({ gsap }) => {
      if (cancelled || !sectionRef.current) return
      ctx = gsap.context(() => {
        gsap.to(bgLayerRef.current, {
          yPercent: 16,
          ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
        })
        gsap.to(midLayerRef.current, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
        })
      }, sectionRef)
    })

    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [reducedMotion])

  function onPointerMove(e: React.PointerEvent) {
    if (reducedMotion) return
    const { innerWidth, innerHeight } = window
    mx.set(((e.clientX - innerWidth / 2) / innerWidth) * 14)
    my.set(((e.clientY - innerHeight / 2) / innerHeight) * 14)
  }

  const techLabel = (id: string) => stack.find((s) => s.id === id)?.label ?? id

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={onPointerMove}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-void px-6 pt-24 sm:px-10"
    >
      {/* depth layer 0 — architectural grid, furthest back */}
      <GridOverlay className="z-0" opacity={0.045} />

      {/* depth layer 1 — far ambient glow, slow parallax */}
      <div ref={bgLayerRef} className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-1/3 h-[55vw] w-[55vw] max-h-[640px] max-w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[120px]"
          style={{ background: 'radial-gradient(circle, #8b7bff, transparent 70%)' }}
        />
      </div>

      {/* depth layer 2 — particles, medium parallax */}
      <motion.div
        ref={midLayerRef}
        style={{ x: springX, y: springY }}
        className="pointer-events-none absolute inset-0"
      >
        <ParticleField className="h-full w-full opacity-30" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        {/* Sits INSIDE the max-width container so it aligns to the content's right
            edge rather than the viewport's, level with the greeting row. Deliberately
            not rotated — the tilt read as a mistake rather than a flourish. */}
        <motion.span
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 1.9 }}
          className="pointer-events-none absolute right-0 top-1 hidden rounded-full border border-line bg-void-2 px-4 py-1.5 font-body text-[11px] font-medium tracking-[0.15em] text-mist sm:block"
        >
          Portfolio — 2026
        </motion.span>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
          className="mb-5 flex items-center gap-3"
        >
          <Portrait src={profile.photo} alt={profile.name} initials="HK" size="sm" />
          <p className="font-body text-base text-mist sm:text-lg">Hi, I&rsquo;m Himanshi.</p>
        </motion.div>

        <h1 className="font-display text-[15vw] font-medium leading-[0.92] tracking-[-0.02em] text-off-white sm:text-[9vw] lg:text-[7.2vw]">
          <TextReveal text={profile.nameParts.join(' ')} delay={0.55} />
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 1.05 }}
          className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 sm:mt-5"
        >
          {profile.roleTags.map((tag, i) => (
            <span key={tag} className="flex items-center gap-2.5">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-violet" />}
              <span className="font-body text-sm font-medium tracking-wide text-mist sm:text-base">{tag}</span>
            </span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 1.3 }}
          className="mt-7 max-w-xl text-balance font-body text-base text-fog sm:text-lg"
        >
          {profile.positioning}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 1.5 }}
          className="mt-6 flex flex-wrap items-center gap-3"
        >
          {profile.currentlyBuilding && (
            <span className="flex items-center gap-2 rounded-full border border-line bg-void-2 px-3.5 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-violet" />
              </span>
              <span className="font-body text-[11px] font-semibold tracking-wide text-off-white">
                Currently building {profile.currentlyBuilding}
              </span>
            </span>
          )}
          <span className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-body text-[11px] font-medium tracking-wide text-mist">
            <svg width="10" height="12" viewBox="0 0 10 12" fill="none" aria-hidden="true">
              <path d="M5 11S9 7.6 9 4.7A4 4 0 001 4.7C1 7.6 5 11 5 11z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
              <circle cx="5" cy="4.7" r="1.4" stroke="currentColor" strokeWidth="1.1" />
            </svg>
            {profile.location}
          </span>
          {BADGE_TECH.map((id) => (
            <span
              key={id}
              className="rounded-full border border-line px-3 py-1.5 font-body text-[11px] font-medium tracking-wide text-mist"
            >
              {techLabel(id)}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 1.7 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton onClick={onExploreWork} cursor="link">
            Explore My Work
          </MagneticButton>
          <MagneticButton variant="ghost" onClick={onOpenContact} cursor="link">
            Get in Touch
          </MagneticButton>
        </motion.div>
      </div>

    </section>
  )
}
