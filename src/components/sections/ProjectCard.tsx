import { motion } from 'framer-motion'
import type { Project } from '../../data/content'
import { stack } from '../../data/content'
import { AuroraBackground } from '../effects/AuroraBackground'

interface ProjectCardProps {
  project: Project
  index: number
  onOpen: (slug: string) => void
}

function techLabel(id: string) {
  return stack.find((s) => s.id === id)?.label ?? id
}

function hexToRgba(hex: string, alpha: number) {
  const value = parseInt(hex.replace('#', ''), 16)
  const r = (value >> 16) & 255
  const g = (value >> 8) & 255
  const b = value & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const glow = hexToRgba(project.accent[0], 0.4)
  const glowBorder = hexToRgba(project.accent[0], 0.55)

  return (
    <motion.button
      onClick={() => onOpen(project.slug)}
      data-cursor="view"
      initial={{ opacity: 0, y: 30, boxShadow: '0px 0px 0px 0px rgba(0,0,0,0)', borderColor: '#2a2a31' }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      whileHover={{ scale: 1.035, boxShadow: `0px 28px 64px -16px ${glow}`, borderColor: glowBorder }}
      whileTap={{ scale: 0.985 }}
      className="group relative aspect-[4/5] w-[82vw] shrink-0 overflow-hidden rounded-2xl border border-line text-left sm:aspect-video sm:w-[380px] md:w-[440px]"
      aria-label={`View case study — ${project.title}`}
    >
      <div className="absolute inset-0">
        <AuroraBackground colors={project.accent} variant={index} />
      </div>

      {/* base gradient, always present for legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" />

      {/* stronger gradient revealed on hover/focus */}
      <div className="absolute inset-0 hidden bg-gradient-to-t from-void via-void/60 to-void/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100 md:block" />

      <div className="relative flex h-full flex-col justify-end p-5 sm:p-6">
        {project.categories.length > 0 && (
          <p className="mb-2 font-body text-[10px] font-semibold tracking-[0.25em] text-ice uppercase opacity-80">
            {project.categories.join(' / ')}
          </p>
        )}

        <h3 className="font-display text-2xl font-medium leading-tight text-off-white sm:text-3xl">
          {project.title}
        </h3>

        {/* mobile: static, always-visible summary */}
        {project.tagline && <p className="mt-2 font-body text-sm text-fog md:hidden">{project.tagline}</p>}

        {/* desktop: hover-revealed detail — driven by the card's own hover, so it
            works from the first pointer-enter rather than needing height to reveal itself */}
        <div className="hidden translate-y-3 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100 md:block">
          {project.tagline && <p className="mt-2 max-w-[90%] font-body text-sm text-fog">{project.tagline}</p>}

          {project.tech.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((id) => (
                <span
                  key={id}
                  className="rounded-full border border-line px-2.5 py-1 font-body text-[10px] font-medium tracking-wide text-mist"
                >
                  {techLabel(id)}
                </span>
              ))}
            </div>
          )}

          <span className="mt-4 inline-flex items-center gap-2 font-body text-xs font-semibold tracking-[0.2em] text-off-white uppercase">
            View Project
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
              <path d="M1 5h11.5M8 1l4.5 4L8 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </motion.button>
  )
}
