import { projects } from '../../data/content'
import type { SectionKey } from '../../lib/useAppRoute'
import { ContinueExploring } from './ContinueExploring'
import { ProjectRow } from './ProjectRow'
import { SectionHeading } from '../ui/SectionHeading'

interface WorkContentProps {
  onOpen: (slug: string) => void
  onNavigate: (section: SectionKey) => void
}

export function WorkContent({ onOpen, onNavigate }: WorkContentProps) {
  const aiProjects = projects.filter((p) => p.categories.includes('ai'))
  const engineeringProjects = projects.filter((p) => p.categories.includes('engineering'))

  return (
    <div className="relative">
      <div className="mx-auto max-w-[1600px] px-6 pt-10 sm:px-10 sm:pt-14">
        <SectionHeading
          eyebrow="The Work"
          title="Selected Projects"
          description="A small set of real, working projects — spanning applied AI and full-stack engineering."
        />
      </div>

      <div className="mt-14 pb-16">
        <ContinueExploring onNavigate={onNavigate} />

        <ProjectRow title="Featured Projects" eyebrow="Start Here" projects={projects} onOpen={onOpen} />
        <ProjectRow title="AI + Intelligence" eyebrow="Applied Intelligence" projects={aiProjects} onOpen={onOpen} />
        <ProjectRow title="Engineering" eyebrow="Systems & Architecture" projects={engineeringProjects} onOpen={onOpen} />
      </div>
    </div>
  )
}
