import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { certificatePreview, certificates } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { GridOverlay } from '../effects/GridOverlay'

const EASE = [0.16, 1, 0.3, 1] as const

function RibbonIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7.5 13L6 20l5-2.4L16 20l-1.5-7" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
      <path d="M1 5h11.5M8 1l4.5 4L8 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
      <path d="M1 1l9 9M10 1L1 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Full-size certificate viewer.
 *
 * Escape is handled on the CAPTURE phase at window, and stops propagation
 * there. SectionPanel also closes on Escape via a bubble-phase window
 * listener, so without this a single press would close the viewer AND the
 * whole panel underneath it. Capture at the outermost node always runs
 * first, which makes "Escape closes the topmost layer only" deterministic
 * rather than dependent on effect-registration order.
 */
function Lightbox({
  index,
  onClose,
  onStep,
}: {
  index: number
  onClose: () => void
  onStep: (delta: number) => void
}) {
  const certificate = certificates[index]
  const preview = certificatePreview(certificate)
  const closeRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      } else if (e.key === 'ArrowRight') {
        e.stopPropagation()
        onStep(1)
      } else if (e.key === 'ArrowLeft') {
        e.stopPropagation()
        onStep(-1)
      }
    }

    window.addEventListener('keydown', onKey, true)
    return () => {
      window.removeEventListener('keydown', onKey, true)
      previouslyFocused?.focus()
    }
  }, [onClose, onStep])

  return (
    <motion.div
      className="fixed inset-0 z-[170] flex items-center justify-center p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: EASE }}
      role="dialog"
      aria-modal="true"
      aria-label={`${certificate.title} — full certificate`}
    >
      <button
        type="button"
        aria-label="Close certificate viewer"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 8 }}
        transition={{ duration: 0.32, ease: EASE }}
        className="relative flex max-h-full w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-void shadow-[0_40px_120px_-30px_rgba(0,0,0,0.85)]"
      >
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
          <span className="min-w-0">
            <h3 className="truncate font-display text-base font-medium text-off-white sm:text-lg">{certificate.title}</h3>
            <p className="mt-0.5 truncate font-body text-xs text-mist">
              {certificate.issuer} &middot; {certificate.date}
            </p>
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            data-cursor="link"
            className="flex shrink-0 items-center gap-2 rounded-full border border-line px-3.5 py-2 font-body text-[11px] font-semibold tracking-[0.15em] text-off-white uppercase transition-colors hover:border-off-white"
          >
            Close
            <CloseIcon />
          </button>
        </header>

        <div className="flex min-h-0 flex-1 items-center justify-center bg-paper p-3 sm:p-5">
          {preview ? (
            <img
              key={preview.full}
              src={preview.full}
              alt={`${certificate.title}, issued by ${certificate.issuer}`}
              decoding="async"
              className="max-h-[62vh] w-auto max-w-full rounded-lg object-contain shadow-[0_18px_50px_-24px_rgba(24,24,27,0.45)]"
            />
          ) : (
            <p className="py-16 font-body text-sm text-mist">No preview available.</p>
          )}
        </div>

        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4 sm:px-6">
          <span className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onStep(-1)}
              data-cursor="link"
              aria-label="Previous certificate"
              className="flex h-8 w-8 rotate-180 items-center justify-center rounded-full border border-line text-mist transition-colors hover:border-off-white hover:text-off-white"
            >
              <ArrowIcon />
            </button>
            <button
              type="button"
              onClick={() => onStep(1)}
              data-cursor="link"
              aria-label="Next certificate"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-mist transition-colors hover:border-off-white hover:text-off-white"
            >
              <ArrowIcon />
            </button>
            <span className="ml-3 font-body text-[11px] font-semibold tracking-[0.2em] text-smoke tabular-nums">
              {String(index + 1).padStart(2, '0')} / {String(certificates.length).padStart(2, '0')}
            </span>
          </span>

          {certificate.credentialUrl && (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="link"
              className="inline-flex items-center gap-2 font-body text-[11px] font-semibold tracking-[0.2em] text-off-white uppercase transition-colors hover:text-violet"
            >
              Open Original
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M4 2h6v6M10 2L2.5 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          )}
        </footer>
      </motion.div>
    </motion.div>
  )
}

export function CertificatesContent() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const close = useCallback(() => setOpenIndex(null), [])
  const step = useCallback((delta: number) => {
    setOpenIndex((current) => {
      if (current === null) return current
      return (current + delta + certificates.length) % certificates.length
    })
  }, [])

  return (
    <div className="relative overflow-hidden px-6 py-12 sm:px-10 sm:py-16">
      <GridOverlay />
      <div className="relative mx-auto max-w-[1600px]">
        <SectionHeading
          eyebrow="Credentials"
          title="Certificates"
          description="Training and credentials, verified and traceable — every one of these opens the original document."
        />

        {certificates.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mt-16 flex flex-col items-start gap-4 rounded-2xl border border-line bg-void-2 px-8 py-12 text-mist sm:items-center sm:text-center"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-violet">
              <RibbonIcon />
            </span>
            <p className="font-body text-sm">This section is warming up — certificates will appear here soon.</p>
          </motion.div>
        ) : (
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((c, i) => {
              const preview = certificatePreview(c)
              return (
                <motion.button
                  key={`${c.title}-${c.issuer}`}
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  data-cursor="view"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, ease: EASE, delay: (i % 6) * 0.05 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-void-2 text-left transition-[border-color,box-shadow] duration-300 hover:border-violet/50 hover:shadow-[0_20px_50px_-28px_rgba(139,123,255,0.55)]"
                  aria-label={`View certificate — ${c.title}, ${c.issuer}, ${c.date}`}
                >
                  {/* the certificate itself, letterboxed so nothing is cropped away */}
                  <span className="relative block aspect-[4/3] w-full overflow-hidden border-b border-line bg-paper p-3">
                    {preview ? (
                      <img
                        src={preview.thumb}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full rounded object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-violet">
                        <RibbonIcon />
                      </span>
                    )}
                    <span className="absolute right-3 top-3 rounded-full bg-void/85 px-2 py-0.5 font-body text-[10px] font-semibold tracking-[0.15em] text-mist tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </span>

                  <span className="flex flex-1 flex-col gap-3 p-5">
                    <span className="flex-1">
                      <h3 className="font-display text-lg font-medium leading-snug text-off-white">{c.title}</h3>
                      <p className="mt-1 font-body text-sm text-mist">
                        {c.issuer} &middot; {c.date}
                      </p>
                    </span>

                    <span className="inline-flex items-center gap-2 font-body text-[11px] font-semibold tracking-[0.2em] text-mist uppercase transition-colors group-hover:text-off-white">
                      View Certificate
                      <ArrowIcon />
                    </span>
                  </span>
                </motion.button>
              )
            })}
          </div>
        )}
      </div>

      <AnimatePresence>
        {openIndex !== null && <Lightbox key="lightbox" index={openIndex} onClose={close} onStep={step} />}
      </AnimatePresence>
    </div>
  )
}
