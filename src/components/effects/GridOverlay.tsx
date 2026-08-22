interface GridOverlayProps {
  className?: string
  /** Radial fade so the grid reads as an accent, not a hard tiled pattern. */
  fade?: boolean
  opacity?: number
  /** Line color — defaults to the primary ink tone (for light surfaces).
   * Pass 'var(--color-paper)' when placing this on a dark-contrast surface. */
  color?: string
}

/**
 * A faint architectural grid — the kind of quiet structure/texture premium
 * product sites use behind hero and section openers. Very low opacity,
 * masked to fade toward the edges, with a slow drift (killed under
 * prefers-reduced-motion via the global CSS override).
 */
export function GridOverlay({ className = '', fade = true, opacity = 0.05, color = 'var(--color-off-white)' }: GridOverlayProps) {
  const mask = fade ? 'radial-gradient(ellipse 65% 55% at 50% 35%, black 30%, transparent 100%)' : undefined

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 animate-grid-drift ${className}`}
      style={{
        opacity,
        backgroundImage: `linear-gradient(to right, ${color} 1px, transparent 1px), linear-gradient(to bottom, ${color} 1px, transparent 1px)`,
        backgroundSize: '56px 56px',
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    />
  )
}
