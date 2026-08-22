import type { Project } from '../../data/content'
import { ProjectCard } from './ProjectCard'

interface ProjectGridProps {
  projects: Project[]
  onOpen: (slug: string) => void
}

/** A genuinely scrollable grid — no hidden horizontal drag, just the panel's own vertical scroll. */
export function ProjectGrid({ projects, onOpen }: ProjectGridProps) {
  if (projects.length === 0) {
    return <p className="px-6 py-16 text-center font-body text-sm text-mist sm:px-10">Nothing in this category yet.</p>
  }

  return (
    <div className="grid grid-cols-1 gap-6 px-6 sm:grid-cols-2 sm:px-10 lg:grid-cols-3">
      {projects.map((project, i) => (
        <ProjectCard key={project.slug} project={project} index={i} onOpen={onOpen} />
      ))}
    </div>
  )
}
