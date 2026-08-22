import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { profile, projects, certificates, stack } from '../../data/content'
import { GridOverlay } from '../effects/GridOverlay'
import { usePrefersReducedMotion } from '../../lib/useReducedMotion'

const EASE = [0.16, 1, 0.3, 1] as const

const STATS = [
  { value: projects.length, label: 'Projects' },
  { value: certificates.length, label: 'Certificates' },
  { value: stack.length, label: 'Technologies' },
]

function AnimatedStat({ value, label, delay }: { value: number; label: string; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.8 })
  const reducedMotion = usePrefersReducedMotion()
  const [display, setDisplay] = useState(reducedMotion ? value : 0)

  useEffect(() => {
    if (!inView || reducedMotion) return
    const controls = animate(0, value, {
      duration: 1.1,
      delay,
      ease: EASE,
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reducedMotion, value, delay])

  return (
    <div>
      <span ref={ref} className="block font-display text-4xl font-medium text-off-white sm:text-5xl">
        {display}
      </span>
      <span className="mt-1 block font-body text-[10px] font-semibold tracking-[0.25em] text-smoke uppercase">
        {label}
      </span>
    </div>
  )
}

export function AboutContent() {
  return (
    <div className="relative overflow-hidden px-6 py-12 sm:px-10 sm:py-16">
      <GridOverlay />
      <div className="relative mx-auto max-w-[1600px]">
        <div className="mb-14 flex items-center gap-4">
          <span className="h-px w-8 bg-line" />
          <p className="font-body text-xs font-semibold tracking-[0.3em] text-violet uppercase">
            The Person Behind the Code
          </p>
        </div>

        <div>
          {profile.aboutStatement.map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.12 }}
                className="font-display text-[10vw] font-medium leading-[1.02] tracking-[-0.02em] text-off-white sm:text-6xl md:text-7xl"
              >
                {line}
              </motion.p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr]">
          {/* story column */}
          <div className="flex flex-col gap-6">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
              className="max-w-xl text-balance font-body text-lg leading-relaxed text-fog"
            >
              {profile.positioning}
            </motion.p>

            {profile.story.length > 0 && (
              <div className="flex flex-col gap-4 border-t border-line pt-6">
                <p className="font-body text-xs font-semibold tracking-[0.3em] text-violet uppercase">
                  The Story So Far
                </p>
                {profile.story.map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.1 }}
                    className="max-w-xl font-body text-base leading-relaxed text-fog"
                  >
                    {para}
                  </motion.p>
                ))}
              </div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
              className="mt-2 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6"
            >
              {STATS.map((stat, i) => (
                <AnimatedStat key={stat.label} value={stat.value} label={stat.label} delay={0.1 + i * 0.15} />
              ))}
            </motion.div>
          </div>

          {/* photo + credits column */}
          <div className="flex flex-col gap-8">
            {profile.photo && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="relative w-fit"
              >
                <motion.div
                  whileHover={{ scale: 1.03, rotate: -1.5 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="relative aspect-square w-56 overflow-hidden rounded-full border-2 border-violet/70 shadow-[0_20px_60px_-20px_rgba(124,106,239,0.35)] sm:w-64"
                >
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    className="h-full w-full object-cover grayscale contrast-125"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/25 via-transparent to-violet/10 mix-blend-multiply" />
                </motion.div>

                {/* small hand-set annotation — restrained, not a sticker wall */}
                <motion.span
                  initial={{ opacity: 0, rotate: -8 }}
                  whileInView={{ opacity: 1, rotate: -6 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="pointer-events-none absolute -right-2 -top-4 font-display text-lg italic text-violet sm:-right-4"
                >
                  Hello!
                </motion.span>
                <span className="absolute -right-6 top-6 rounded-full border border-line bg-void-2 px-3 py-1 font-body text-[10px] font-semibold tracking-[0.15em] text-mist uppercase sm:-right-8">
                  {profile.role}
                </span>
              </motion.div>
            )}

            {profile.focus.length > 0 && (
              <motion.dl
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
                className="flex flex-col gap-5 border-t border-line pt-6"
              >
                {profile.focus.map((item, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <dt className="font-body text-[10px] font-semibold tracking-[0.25em] text-smoke uppercase">
                      {item.label}
                    </dt>
                    <dd className="font-body text-sm text-off-white">{item.detail}</dd>
                  </div>
                ))}
              </motion.dl>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
