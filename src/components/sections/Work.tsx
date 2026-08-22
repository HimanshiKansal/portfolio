import { useState } from 'react'
import { projects, type ProjectCategory } from '../../data/content'
import type { SectionKey } from '../../lib/useAppRoute'
import { ContinueExploring } from './ContinueExploring'
import { ProjectGrid } from './ProjectGrid'
import { SectionHeading } from '../ui/SectionHeading'

interface WorkContentProps {
  onOpen: (slug: string) => void
  onNavigate: (section: SectionKey) => void
}

type Filter = 'all' | ProjectCategory

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'ai', label: 'AI + Intelligence' },
  { key: 'engineering', label: 'Engineering' },
]

export function WorkContent({ onOpen, onNavigate }: WorkContentProps) {
  const [filter, setFilter] = useState<Filter>('all')
  const availableFilters = FILTERS.filter(
    (f) => f.key === 'all' || projects.some((p) => p.categories.includes(f.key as ProjectCategory)),
  )
  const visible = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))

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

        <div className="mb-8 flex flex-wrap gap-2 px-6 sm:px-10">
          {availableFilters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              data-cursor="link"
              aria-current={filter === f.key ? 'true' : undefined}
              className={`rounded-full border px-4 py-2 font-body text-xs font-semibold tracking-[0.15em] uppercase transition-colors ${
                filter === f.key
                  ? 'border-violet bg-violet/15 text-off-white'
                  : 'border-line text-mist hover:border-off-white hover:text-off-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ProjectGrid projects={visible} onOpen={onOpen} />
      </div>
    </div>
  )
}
