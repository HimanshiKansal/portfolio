import { motion } from 'framer-motion'
import type { SectionKey } from '../../lib/useAppRoute'

interface Chapter {
  num: string
  title: string
  target: SectionKey
}

const chapters: Chapter[] = [
  { num: '01', title: 'Certificates', target: 'certificates' },
  { num: '02', title: 'About the Developer', target: 'about' },
  { num: '03', title: 'Tech Stack', target: 'stack' },
  { num: '04', title: "Let's Build Something", target: 'contact' },
]

interface ContinueExploringProps {
  onNavigate: (section: SectionKey) => void
}

/** A quick way to jump straight to another panel without closing this one first. */
export function ContinueExploring({ onNavigate }: ContinueExploringProps) {
  return (
    <div className="py-6 sm:py-8">
      <p className="mb-5 px-6 font-body text-xs font-semibold tracking-[0.3em] text-violet uppercase sm:px-10">
        More to Explore
      </p>

      {/* a wrapping grid, not a horizontal scroller — the old row clipped its
          last card against the panel edge with no visible affordance to scroll */}
      <div className="grid grid-cols-1 gap-4 px-6 sm:grid-cols-2 sm:px-10 lg:grid-cols-4">
        {chapters.map((c, i) => (
          <motion.button
            key={c.target}
            onClick={() => onNavigate(c.target)}
            data-cursor="link"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
            whileHover={{ y: -3 }}
            className="group relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-void-2 px-5 py-5 text-left transition-colors hover:border-violet/50"
          >
            <span className="font-display text-3xl font-medium text-line transition-colors group-hover:text-violet">
              {c.num}
            </span>
            <span className="mt-6 flex items-center justify-between">
              <span className="font-body text-sm font-semibold text-off-white">{c.title}</span>
              <svg
                width="14"
                height="10"
                viewBox="0 0 14 10"
                fill="none"
                className="translate-x-0 text-mist transition-transform duration-300 group-hover:translate-x-1 group-hover:text-off-white"
                aria-hidden="true"
              >
                <path d="M1 5h11.5M8 1l4.5 4L8 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
