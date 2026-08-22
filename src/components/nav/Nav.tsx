import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { nav } from '../../data/content'
import { scrollToSection } from '../../lib/lenisStore'
import { useActiveSection } from '../../lib/useActiveSection'
import { MobileMenu } from './MobileMenu'

const SECTION_IDS = nav.map((n) => n.href)

interface NavProps {
  onOpenProfiles: () => void
}

export function Nav({ onOpenProfiles }: NavProps) {
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-[120] transition-[background-color,border-color,backdrop-filter] duration-500 ${
          solid || menuOpen
            ? 'border-b border-line bg-void/80 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 sm:px-10">
          <button
            onClick={() => scrollToSection('home')}
            data-cursor="link"
            className="font-display text-lg font-semibold tracking-[0.05em] text-off-white"
            aria-label="Back to top"
          >
            HK
          </button>

          <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
            {nav.map((item) => (
              <button
                key={item.href}
                data-cursor="link"
                onClick={() => scrollToSection(item.href)}
                className="group relative py-1 font-body text-xs font-semibold tracking-[0.2em] uppercase text-mist transition-colors hover:text-off-white"
                aria-current={active === item.href ? 'true' : undefined}
              >
                {item.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px bg-off-white transition-all duration-300 ${
                    active === item.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenProfiles}
              data-cursor="link"
              aria-label="Choose a profile"
              title="Choose a profile"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-mist transition-colors hover:border-off-white hover:text-off-white"
            >
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                <rect x="1" y="1" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
                <rect x="8.5" y="1" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
                <rect x="1" y="8.5" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
                <rect x="8.5" y="8.5" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              data-cursor="link"
              className="relative flex h-9 w-9 flex-col items-center justify-center gap-[5px] md:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <motion.span
                animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 }}
                className="h-px w-6 bg-off-white"
              />
              <motion.span animate={{ opacity: menuOpen ? 0 : 1 }} className="h-px w-6 bg-off-white" />
              <motion.span
                animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -6 : 0 }}
                className="h-px w-6 bg-off-white"
              />
            </button>
          </div>
        </div>
      </motion.header>

      <div id="mobile-menu">
        <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} active={active} />
      </div>
    </>
  )
}
