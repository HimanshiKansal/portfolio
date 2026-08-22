import { projects } from '../../data/content'
import { ContinueExploring } from './ContinueExploring'
import { ProjectRow } from './ProjectRow'
import { SectionHeading } from '../ui/SectionHeading'

interface WorkProps {
  onOpen: (slug: string) => void
}

export function Work({ onOpen }: WorkProps) {
  const aiProjects = projects.filter((p) => p.categories.includes('ai'))
  const engineeringProjects = projects.filter((p) => p.categories.includes('engineering'))

  return (
    <section id="work" className="relative bg-void py-24 sm:py-32">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <SectionHeading
          eyebrow="The Work"
          title="Selected Projects"
          description="A small set of real, working projects — spanning applied AI and full-stack engineering."
        />
      </div>

      <div className="mt-16">
        <ContinueExploring />

        <div id="row-featured">
          <ProjectRow title="Featured Projects" eyebrow="Start Here" projects={projects} onOpen={onOpen} />
        </div>

        <div id="row-ai">
          <ProjectRow title="AI + Intelligence" eyebrow="Applied Intelligence" projects={aiProjects} onOpen={onOpen} />
        </div>

        <div id="row-engineering">
          <ProjectRow title="Engineering" eyebrow="Systems & Architecture" projects={engineeringProjects} onOpen={onOpen} />
        </div>
      </div>
    </section>
  )
}
