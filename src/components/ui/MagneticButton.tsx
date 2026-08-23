import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useMagnetic } from '../../lib/useMagnetic'

interface MagneticButtonProps {
  children: ReactNode
  onClick?: () => void
  href?: string
  variant?: 'primary' | 'ghost'
  className?: string
  cursor?: 'link' | 'view'
  ariaLabel?: string
}

export function MagneticButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  cursor = 'link',
  ariaLabel,
}: MagneticButtonProps) {
  const { ref, x, y, onPointerMove, onPointerLeave } = useMagnetic(0.3)

  const base =
    'group relative inline-flex items-center gap-3 rounded-full px-8 py-4 font-body text-sm font-semibold tracking-[0.08em] uppercase transition-colors duration-300'
  const styles =
    variant === 'primary'
      // the transparent border keeps both variants the SAME height — the ghost
      // variant's 1px border would otherwise make it 2px taller in a shared row
      ? 'border border-transparent bg-off-white text-void hover:bg-violet hover:text-paper'
      : 'border border-line text-off-white hover:border-off-white hover:bg-off-white/[0.06]'

  return (
    <motion.div
      ref={ref as React.Ref<HTMLDivElement>}
      style={{ x, y }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          onClick={onClick}
          data-cursor={cursor}
          aria-label={ariaLabel}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noreferrer' : undefined}
          className={`${base} ${styles} ${className}`}
        >
          {children}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          data-cursor={cursor}
          aria-label={ariaLabel}
          className={`${base} ${styles} ${className}`}
        >
          {children}
        </button>
      )}
    </motion.div>
  )
}
