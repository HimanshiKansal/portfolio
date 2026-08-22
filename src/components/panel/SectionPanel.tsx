import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { nav } from '../../data/content'
import type { SectionKey } from '../../lib/useAppRoute'
import { useBodyScrollLock } from '../../lib/useBodyScrollLock'

interface SectionPanelProps {
  section: SectionKey
  title: string
  onClose: () => void
  onNavigate: (section: SectionKey) => void
  /** false while a project case study is open on top of this panel, so a
   * single Escape press closes the topmost layer only. */
  dismissOnEscape?: boolean
  children: ReactNode
}

const EASE = [0.16, 1, 0.3, 1] as const

const PANEL_NAV_ITEMS = nav.filter((item) => item.href !== 'home') as { label: string; href: SectionKey; num: string }[]

/**
 * The reusable "independent window" shell every section opens inside —
 * dimmed/blurred homepage behind, a large inset card in front, its own
 * header (title, quick cross-panel nav, close) and its own scroll region.
 * Section-specific components (WorkContent, AboutContent, ...) are passed
 * as children rather than each reimplementing this chrome.
 */
export function SectionPanel({ section, title, onClose, onNavigate, dismissOnEscape = true, children }: SectionPanelProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)
  useBodyScrollLock(true)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeBtnRef.current?.focus()

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && dismissOnEscape) onClose()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      previouslyFocused?.focus()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dismissOnEscape])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} panel`}
      className="fixed inset-0 z-[160]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      {/* dimmed/blurred homepage behind — click to close */}
      <motion.button
        type="button"
        aria-label="Close panel"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-charcoal/[0.09] backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      />

      {/* the window itself */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="absolute inset-2 flex flex-col overflow-hidden rounded-2xl border border-line bg-void shadow-[0_40px_100px_-36px_rgba(24,24,27,0.28)] sm:inset-6 sm:rounded-3xl lg:inset-10"
      >
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-line bg-void/95 px-5 py-4 backdrop-blur-sm sm:px-8 sm:py-5">
          <span className="flex items-baseline gap-3">
            <span className="font-body text-xs font-semibold tracking-[0.15em] text-smoke">
              {PANEL_NAV_ITEMS.find((item) => item.href === section)?.num}
            </span>
            <h2 className="font-display text-lg font-semibold tracking-[0.05em] text-off-white sm:text-xl">{title}</h2>
          </span>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Panel navigation">
            {PANEL_NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => onNavigate(item.href)}
                data-cursor="link"
                aria-current={item.href === section ? 'true' : undefined}
                className={`font-body text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors ${
                  item.href === section ? 'text-violet' : 'text-mist hover:text-off-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            ref={closeBtnRef}
            onClick={onClose}
            data-cursor="link"
            className="flex shrink-0 items-center gap-2 rounded-full border border-line px-3.5 py-2 font-body text-[11px] font-semibold tracking-[0.15em] text-off-white uppercase transition-colors hover:border-off-white sm:px-4"
          >
            Close
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
              <path d="M1 1l9 9M10 1L1 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain">
          {children}
        </div>
      </motion.div>
    </motion.div>
  )
}
