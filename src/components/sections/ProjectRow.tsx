import { useRef } from 'react'
import { motion } from 'framer-motion'
import type { Project } from '../../data/content'
import { ProjectCard } from './ProjectCard'

interface ProjectRowProps {
  title: string
  eyebrow?: string
  projects: Project[]
  onOpen: (slug: string) => void
}

export function ProjectRow({ title, eyebrow, projects, onOpen }: ProjectRowProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null)

  function scrollBy(dir: 1 | -1) {
    scrollerRef.current?.scrollBy({ left: dir * 420, behavior: 'smooth' })
  }

  if (projects.length === 0) return null

  return (
    <div className="py-4">
      <div className="mb-5 flex items-end justify-between px-6 sm:px-10">
        <div>
          {eyebrow && (
            <p className="mb-2 font-body text-xs font-semibold tracking-[0.3em] text-violet uppercase">{eyebrow}</p>
          )}
          <h3 className="font-display text-2xl font-medium text-off-white sm:text-3xl">{title}</h3>
        </div>

        <div className="hidden gap-2 sm:flex">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => scrollBy(-1)}
            data-cursor="link"
            aria-label={`Scroll ${title} left`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-off-white transition-colors hover:border-off-white"
          >
            <svg width="8" height="13" viewBox="0 0 8 13" fill="none" aria-hidden="true">
              <path d="M7 1L1 6.5L7 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => scrollBy(1)}
            data-cursor="link"
            aria-label={`Scroll ${title} right`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-off-white transition-colors hover:border-off-white"
          >
            <svg width="8" height="13" viewBox="0 0 8 13" fill="none" aria-hidden="true">
              <path d="M1 1L7 6.5L1 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-6 pb-4 sm:px-10"
      >
        {projects.map((project, i) => (
          <div key={project.slug} className="snap-start">
            <ProjectCard project={project} index={i} onOpen={onOpen} />
          </div>
        ))}
      </div>
    </div>
  )
}
