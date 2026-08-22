import { useLayoutEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ParticleField } from '../effects/ParticleField'
import { GridOverlay } from '../effects/GridOverlay'
import { TextReveal } from '../ui/TextReveal'
import { MagneticButton } from '../ui/MagneticButton'
import { profile } from '../../data/content'
import { scrollToSection } from '../../lib/lenisStore'
import { ensureGsap } from '../../lib/gsapSetup'
import { usePrefersReducedMotion } from '../../lib/useReducedMotion'

interface HeroProps {
  onPlayIntro: () => void
}

export function Hero({ onPlayIntro }: HeroProps) {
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
          yPercent: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        })
        gsap.to(midLayerRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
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
    mx.set(((e.clientX - innerWidth / 2) / innerWidth) * 18)
    my.set(((e.clientY - innerHeight / 2) / innerHeight) * 18)
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={onPointerMove}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-void px-6 pt-24 sm:px-10"
    >
      {/* depth layer 0 — architectural grid, furthest back */}
      <GridOverlay className="z-0" />

      {/* depth layer 1 — far ambient glow, slow parallax */}
      <div ref={bgLayerRef} className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-1/3 h-[60vw] w-[60vw] max-h-[700px] max-w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[110px]"
          style={{ background: 'radial-gradient(circle, #5c4fc4, transparent 70%)' }}
        />
      </div>

      {/* depth layer 2 — particles, medium parallax */}
      <motion.div
        ref={midLayerRef}
        style={{ x: springX, y: springY }}
        className="pointer-events-none absolute inset-0"
      >
        <ParticleField className="h-full w-full opacity-60" />
      </motion.div>

      {/* vignette — frames the shot, keeps focus centered */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 75% 70% at 50% 45%, transparent 45%, rgba(8,8,10,0.75) 100%)' }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="mb-6 font-body text-xs font-semibold tracking-[0.35em] text-mist uppercase"
        >
          Portfolio &mdash; {profile.role}
        </motion.p>

        <h1 className="font-display text-[15vw] font-medium leading-[0.92] tracking-[-0.02em] text-off-white sm:text-[9vw] lg:text-[7.2vw]">
          <TextReveal text={profile.nameParts.join(' ')} delay={0.55} />
        </h1>

        <div className="mt-3 sm:mt-4">
          <TextReveal
            as="h2"
            text={profile.role}
            delay={1.05}
            className="font-display text-[7vw] font-medium leading-[0.95] tracking-[-0.02em] text-mist sm:text-[4vw] lg:text-[2.6vw]"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 1.5 }}
          className="mt-8 max-w-xl text-balance font-body text-base text-fog sm:text-lg"
        >
          {profile.positioning}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 1.75 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton onClick={() => scrollToSection('work')} cursor="link">
            Explore My Work
          </MagneticButton>
          <MagneticButton variant="ghost" onClick={onPlayIntro} cursor="view">
            Play Intro
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
        className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex"
      >
        <span className="font-body text-[10px] font-semibold tracking-[0.3em] text-smoke uppercase">Scroll</span>
        <motion.span
          animate={reducedMotion ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="h-10 w-px bg-gradient-to-b from-smoke to-transparent"
        />
      </motion.div>
    </section>
  )
}
