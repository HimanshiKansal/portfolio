import { AnimatePresence, motion } from 'framer-motion'
import { nav, profile } from '../../data/content'
import type { SectionKey } from '../../lib/useAppRoute'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  active: SectionKey | null
  onNavigate: (href: string) => void
}

const EASE = [0.16, 1, 0.3, 1] as const

export function MobileMenu({ open, onClose, active, onNavigate }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="fixed inset-0 z-[150] flex flex-col justify-between bg-void px-6 pb-10 pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <nav className="flex flex-col gap-2">
            {nav.map((item, i) => {
              const isActive = item.href === 'home' ? active === null : item.href === active
              return (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.1 + i * 0.06 }}
                  onClick={() => onNavigate(item.href)}
                  className={`border-b border-line py-5 text-left font-display text-4xl font-medium transition-colors ${
                    isActive ? 'text-violet' : 'text-off-white'
                  }`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {item.label}
                </motion.button>
              )
            })}
          </nav>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col gap-1 font-body text-sm text-mist"
          >
            <a href={`mailto:${profile.email}`} onClick={onClose} className="w-fit hover:text-off-white">
              {profile.email}
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
