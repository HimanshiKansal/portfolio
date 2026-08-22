import { motion } from 'framer-motion'
import { profile } from '../../data/content'
import { GridOverlay } from '../effects/GridOverlay'

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-void py-24 sm:py-32">
      <GridOverlay />
      <div className="relative mx-auto max-w-[1600px] px-6 sm:px-10">
        <div className="mb-14 flex items-center gap-4">
          <span className="h-px w-8 bg-line" />
          <p className="font-body text-xs font-semibold tracking-[0.3em] text-violet uppercase">
            The Person Behind the Code
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            {profile.aboutStatement.map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.p
                  initial={{ y: '100%', opacity: 0 }}
                  whileInView={{ y: '0%', opacity: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
                  className="font-display text-[10vw] font-medium leading-[1.02] tracking-[-0.02em] text-off-white sm:text-6xl md:text-7xl"
                >
                  {line}
                </motion.p>
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-end gap-8">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="max-w-md text-balance font-body text-lg leading-relaxed text-fog"
            >
              {profile.positioning}
            </motion.p>

            {profile.focus.length > 0 && (
              <motion.dl
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.42 }}
                className="flex flex-col gap-5 border-t border-line pt-6"
              >
                {profile.focus.map((item, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <dt className="font-body text-[10px] font-semibold tracking-[0.25em] text-smoke uppercase">
                      {item.label}
                    </dt>
                    <dd className="font-body text-sm text-off-white">{item.detail}</dd>
                  </div>
                ))}
              </motion.dl>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
