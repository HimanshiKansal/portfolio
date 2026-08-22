import { motion } from 'framer-motion'
import { scrollToSection } from '../../lib/lenisStore'

interface Chapter {
  ep: string
  title: string
  target: string
}

const chapters: Chapter[] = [
  { ep: '01', title: 'Featured Projects', target: 'row-featured' },
  { ep: '02', title: 'AI + Intelligence', target: 'row-ai' },
  { ep: '03', title: 'Engineering', target: 'row-engineering' },
  { ep: '04', title: 'Certificates', target: 'certificates' },
  { ep: '05', title: 'About the Developer', target: 'about' },
  { ep: '06', title: 'Tech Stack', target: 'stack' },
  { ep: '07', title: "Let's Build Something", target: 'contact' },
]

/** A streaming-platform "continue watching" row — repurposed as a real, working table of contents for the page. */
export function ContinueExploring() {
  return (
    <div className="py-10 sm:py-14">
      <p className="mb-5 px-6 font-body text-xs font-semibold tracking-[0.3em] text-violet uppercase sm:px-10">
        Continue Exploring
      </p>

      <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-6 pb-2 sm:px-10">
        {chapters.map((c, i) => (
          <motion.button
            key={c.target}
            onClick={() => scrollToSection(c.target)}
            data-cursor="link"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
            whileHover={{ y: -3 }}
            className="group relative flex w-[240px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-xl border border-line bg-charcoal px-5 py-5 text-left transition-colors hover:border-violet/60 sm:w-[260px]"
          >
            <span className="font-display text-3xl font-medium text-line transition-colors group-hover:text-violet">
              {c.ep}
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
