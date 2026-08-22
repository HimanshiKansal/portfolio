import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import type { Project } from '../../data/content'
import { stack } from '../../data/content'
import { AuroraBackground } from '../effects/AuroraBackground'
import { MagneticButton } from '../ui/MagneticButton'
import { TextReveal } from '../ui/TextReveal'
import { useBodyScrollLock } from '../../lib/useBodyScrollLock'

interface CaseStudyProps {
  project: Project
  index: number
  onClose: () => void
}

const EASE = [0.16, 1, 0.3, 1] as const

function CaseSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="border-t border-line py-10 sm:py-12"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[220px_1fr] sm:gap-10">
        <p className="font-body text-xs font-semibold tracking-[0.3em] text-violet uppercase">{label}</p>
        <div className="max-w-2xl">{children}</div>
      </div>
    </motion.div>
  )
}

export function CaseStudy({ project, index, onClose }: CaseStudyProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)
  const cs = project.caseStudy
  useBodyScrollLock(true)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeBtnRef.current?.focus()

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      previouslyFocused?.focus()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const techTags = project.tech.map((id) => stack.find((s) => s.id === id)?.label ?? id)
  const hasCaseStudyContent = Boolean(
    cs.problem ||
      cs.whyItMatters ||
      cs.idea ||
      cs.howIBuilt ||
      cs.keyFeatures?.length ||
      cs.aiIntelligence ||
      cs.uiProductExperience ||
      cs.challenges ||
      cs.outcome,
  )

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      className="fixed inset-0 z-[180] bg-void"
      initial={{ opacity: 0, scale: 1.04, filter: 'blur(16px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.97, filter: 'blur(10px)' }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div ref={scrollerRef} data-lenis-prevent className="h-full w-full overflow-y-auto">
        {/* cinematic hero */}
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="relative h-[70vh] min-h-[420px] w-full overflow-hidden sm:h-[80vh]"
        >
          <div className="absolute inset-0">
            <AuroraBackground colors={project.accent} variant={index} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/15" />

          <div className="relative flex h-full flex-col justify-end px-6 pb-14 sm:px-10 lg:px-16">
            {project.categories.length > 0 && (
              <p className="mb-4 font-body text-xs font-semibold tracking-[0.3em] text-ice uppercase">
                {project.categories.join(' / ')}
              </p>
            )}
            <h1 className="max-w-4xl text-balance font-display text-5xl font-medium leading-[0.98] tracking-[-0.02em] text-paper sm:text-6xl lg:text-7xl">
              <TextReveal text={project.title} stagger={0.06} />
            </h1>
            {project.tagline && (
              <p className="mt-5 max-w-xl text-balance font-body text-base text-paper/75 sm:text-lg">{project.tagline}</p>
            )}
          </div>
        </motion.div>

        {/* nav bar over hero — stays pinned while scrolling past both the dark
            hero image and the light body below, so it keeps its own
            dark-glass treatment throughout rather than trying to adapt */}
        <div className="fixed inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-5 sm:px-10">
          <button
            onClick={onClose}
            data-cursor="link"
            className="flex items-center gap-2 rounded-full border border-line-dark bg-charcoal/60 px-4 py-2 font-body text-xs font-semibold tracking-[0.15em] text-paper uppercase backdrop-blur-md transition-colors hover:border-paper/50"
          >
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
              <path d="M9 4H1M1 4l3-3M1 4l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to Projects
          </button>
          <button
            ref={closeBtnRef}
            onClick={onClose}
            data-cursor="link"
            aria-label="Close case study"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line-dark bg-charcoal/60 text-paper backdrop-blur-md transition-colors hover:border-paper/50"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* body */}
        <div className="mx-auto max-w-4xl px-6 pb-28 sm:px-10 lg:px-0">
          {!hasCaseStudyContent && (
            <div className="flex flex-col items-start gap-3 border-t border-line py-14 text-mist sm:items-center sm:text-center">
              <p className="font-body text-sm">
                The full case study for this one is still being written — check back soon for the story behind it.
              </p>
            </div>
          )}

          {cs.problem && (
            <CaseSection label="Problem">
              <p className="font-body text-lg leading-relaxed text-fog">{cs.problem}</p>
            </CaseSection>
          )}

          {cs.whyItMatters && (
            <CaseSection label="Why It Matters">
              <p className="font-body text-lg leading-relaxed text-fog">{cs.whyItMatters}</p>
            </CaseSection>
          )}

          {cs.idea && (
            <CaseSection label="The Idea">
              <p className="font-body text-lg leading-relaxed text-fog">{cs.idea}</p>
            </CaseSection>
          )}

          {cs.howIBuilt && (
            <CaseSection label="How I Built It">
              <p className="font-body text-lg leading-relaxed text-fog">{cs.howIBuilt}</p>
            </CaseSection>
          )}

          {cs.keyFeatures && cs.keyFeatures.length > 0 && (
            <CaseSection label="Key Features">
              <ul className="flex flex-col gap-3">
                {cs.keyFeatures.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 font-body text-lg leading-relaxed text-fog">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-violet" />
                    {f}
                  </li>
                ))}
              </ul>
            </CaseSection>
          )}

          {cs.aiIntelligence && (
            <CaseSection label="AI / Intelligence">
              <p className="font-body text-lg leading-relaxed text-fog">{cs.aiIntelligence}</p>
            </CaseSection>
          )}

          {techTags.length > 0 && (
            <CaseSection label="Tech Stack">
              <div className="flex flex-wrap gap-2">
                {techTags.map((t) => (
                  <span key={t} className="rounded-full border border-line px-3.5 py-1.5 font-body text-xs font-medium text-mist">
                    {t}
                  </span>
                ))}
              </div>
            </CaseSection>
          )}

          {cs.uiProductExperience && (
            <CaseSection label="UI / Product Experience">
              <p className="font-body text-lg leading-relaxed text-fog">{cs.uiProductExperience}</p>
            </CaseSection>
          )}

          {cs.challenges && (
            <CaseSection label="Challenges">
              <p className="font-body text-lg leading-relaxed text-fog">{cs.challenges}</p>
            </CaseSection>
          )}

          {cs.outcome && (
            <CaseSection label="Outcome">
              <p className="font-body text-lg leading-relaxed text-fog">{cs.outcome}</p>
            </CaseSection>
          )}

          <div className="mt-14 flex flex-wrap items-center gap-4">
            {project.links.demo && (
              <MagneticButton href={project.links.demo} cursor="link">
                Live Demo
              </MagneticButton>
            )}
            {project.links.github && (
              <MagneticButton href={project.links.github} variant="ghost" cursor="link">
                GitHub
              </MagneticButton>
            )}
            <MagneticButton variant="ghost" onClick={onClose} cursor="link">
              Back to Projects
            </MagneticButton>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
