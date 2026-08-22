import { motion } from 'framer-motion'
import { certificates } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { GridOverlay } from '../effects/GridOverlay'

function RibbonIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7.5 13L6 20l5-2.4L16 20l-1.5-7" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  )
}

export function Certificates() {
  return (
    <section id="certificates" className="relative overflow-hidden bg-void py-24 sm:py-32">
      <GridOverlay />
      <div className="relative mx-auto max-w-[1600px] px-6 sm:px-10">
        <SectionHeading
          eyebrow="Credentials"
          title="Certificates"
          description="Training and credentials, verified and traceable — not just claimed."
        />

        {certificates.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 flex flex-col items-start gap-4 rounded-2xl border border-line bg-charcoal px-8 py-12 text-mist sm:items-center sm:text-center"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-violet">
              <RibbonIcon />
            </span>
            <p className="font-body text-sm">This section is warming up — certificates will appear here soon.</p>
          </motion.div>
        ) : (
          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((c, i) => (
              <motion.div
                key={`${c.title}-${c.issuer}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
                className="flex flex-col justify-between gap-6 rounded-2xl border border-line bg-charcoal p-6 transition-colors hover:border-violet/50"
              >
                <div>
                  <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-line text-violet">
                    <RibbonIcon />
                  </span>
                  <h3 className="font-display text-xl font-medium text-off-white">{c.title}</h3>
                  <p className="mt-1 font-body text-sm text-mist">
                    {c.issuer} &middot; {c.date}
                  </p>
                </div>

                {c.credentialUrl && (
                  <a
                    href={c.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="link"
                    className="inline-flex w-fit items-center gap-2 font-body text-xs font-semibold tracking-[0.2em] text-off-white uppercase"
                  >
                    View Credential
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                      <path d="M1 5h11.5M8 1l4.5 4L8 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
