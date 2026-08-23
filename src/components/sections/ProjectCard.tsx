import { motion } from 'framer-motion'
import type { Project } from '../../data/content'
import { stack } from '../../data/content'
import { AuroraBackground } from '../effects/AuroraBackground'
import { hexToRgba } from '../../lib/color'

interface ProjectCardProps {
  project: Project
  index: number
  onOpen: (slug: string) => void
}

function techLabel(id: string) {
  return stack.find((s) => s.id === id)?.label ?? id
}

/** Cycles a light rhythm across the grid so cards aren't all identical —
 * featured (wider, bigger visual), split (mockup beside text on large
 * screens), standard (a slight vertical offset). Same design system
 * throughout: only the composition varies, not the visual language. */
function layoutFor(index: number): 'featured' | 'split' | 'standard' {
  const cycle = index % 3
  if (cycle === 0) return 'featured'
  if (cycle === 2) return 'split'
  return 'standard'
}

/**
 * Streaming-card shell around a light "browser window" mockup — the closest
 * an original, non-invented visual can get to a genuine product screenshot,
 * rather than a full-bleed abstract gradient pretending to be one. The
 * frame stays a deliberate dark-contrast surface against the site's light
 * pages, so its text uses the `paper` (light) token, not `off-white`.
 */
export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const glow = hexToRgba(project.accent[0], 0.35)
  const glowBorder = hexToRgba(project.accent[0], 0.6)
  const layout = layoutFor(index)

  return (
    <motion.button
      onClick={() => onOpen(project.slug)}
      data-cursor="view"
      initial={{ opacity: 0, y: 30, boxShadow: '0px 0px 0px 0px rgba(0,0,0,0)', borderColor: '#34343f' }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (index % 6) * 0.06 }}
      whileHover={{ scale: 1.015, boxShadow: `0px 24px 56px -18px ${glow}`, borderColor: glowBorder }}
      whileTap={{ scale: 0.99 }}
      className={`group relative flex w-full flex-col overflow-hidden rounded-2xl border border-line-dark bg-charcoal p-2.5 text-left sm:p-3 ${
        layout === 'featured' ? 'lg:col-span-2' : ''
      } ${layout === 'standard' ? 'lg:mt-10' : ''}`}
      aria-label={`View case study — ${project.title}`}
    >
      <div className={`flex flex-1 flex-col ${layout === 'split' ? 'lg:flex-row lg:items-stretch lg:gap-5' : ''}`}>
        <div className={layout === 'split' ? 'lg:w-[54%] lg:shrink-0' : ''}>
          {/* browser chrome */}
          <div className="mb-2.5 flex items-center gap-2 px-1.5 sm:mb-3">
            <span className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-paper/25" />
              <span className="h-2 w-2 rounded-full bg-paper/25" />
              <span className="h-2 w-2 rounded-full bg-paper/25" />
            </span>
            <span className="h-4 flex-1 rounded-full bg-paper/10" />
          </div>

          {/* the "screen" — a genuine light-mode mockup instead of an abstract dark banner */}
          <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <motion.div
              initial={{ scale: 1.06 }}
              whileHover={{ scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <AuroraBackground colors={project.accent} variant={index} tone="light" />
            </motion.div>
          </div>
        </div>

        {/* footer — always-legible dark panel, no longer riding on top of an image */}
        <div
          className={`flex flex-col gap-2 px-1.5 pb-1 pt-4 sm:pt-5 ${
            layout === 'split' ? 'lg:flex-1 lg:justify-center lg:pt-0' : ''
          }`}
        >
          {(project.categories.length > 0 || project.timeline) && (
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-body text-[10px] font-semibold tracking-[0.25em] uppercase">
              {project.categories.length > 0 && <span className="text-ice opacity-80">{project.categories.join(' / ')}</span>}
              {project.categories.length > 0 && project.timeline && <span className="h-2.5 w-px bg-paper/25" aria-hidden="true" />}
              {project.timeline && <span className="text-paper/45">{project.timeline}</span>}
            </p>
          )}

          <h3
            className={`font-display font-medium leading-tight text-paper ${
              layout === 'featured' ? 'text-xl sm:text-2xl lg:text-3xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {project.title}
          </h3>

          {project.tagline && <p className="font-body text-sm text-paper/70">{project.tagline}</p>}

          <div className="mt-1 hidden max-h-0 flex-col gap-3 overflow-hidden opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-h-40 group-hover:opacity-100 group-focus:max-h-40 group-focus:opacity-100 md:flex">
            {project.tech.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.tech.map((id) => (
                  <span
                    key={id}
                    className="rounded-full border border-line-dark px-2.5 py-1 font-body text-[10px] font-medium tracking-wide text-paper/60"
                  >
                    {techLabel(id)}
                  </span>
                ))}
              </div>
            )}

            <span className="inline-flex items-center gap-2 font-body text-xs font-semibold tracking-[0.2em] text-paper uppercase">
              View Case Study
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                <path d="M1 5h11.5M8 1l4.5 4L8 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>

          <span className="mt-1 inline-flex items-center gap-2 font-body text-xs font-semibold tracking-[0.2em] text-paper/60 uppercase md:hidden">
            View Case Study
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
              <path d="M1 5h11.5M8 1l4.5 4L8 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </motion.button>
  )
}
