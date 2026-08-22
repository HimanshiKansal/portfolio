interface AuroraBackgroundProps {
  colors: [string, string]
  variant?: number
  className?: string
  /** 'dark' (default) for full-bleed hero/card backgrounds with white text
   * overlaid. 'light' renders the same generative art against an off-white
   * base — used as the "screen" inside a project card's browser-window
   * mockup, standing in for a genuine light-mode product screenshot. */
  tone?: 'dark' | 'light'
}

/**
 * Original, generative "poster" art used behind project cards and the
 * case-study hero — layered blurred gradient fields tuned per-project,
 * standing in for photography/screenshots without inventing any.
 */
export function AuroraBackground({ colors, variant = 0, className = '', tone = 'dark' }: AuroraBackgroundProps) {
  const [a, b] = colors
  const positions = [
    { top: '-20%', left: '-10%' },
    { top: '10%', left: '55%' },
    { top: '55%', left: '10%' },
  ]
  const p1 = positions[variant % positions.length]
  const p2 = positions[(variant + 1) % positions.length]

  if (tone === 'light') {
    return (
      <div className={`pointer-events-none absolute inset-0 overflow-hidden bg-off-white ${className}`}>
        <div
          className="absolute h-[75%] w-[75%] rounded-full opacity-30 blur-[60px]"
          style={{ background: a, ...p1 }}
        />
        <div
          className="absolute h-[65%] w-[65%] rounded-full opacity-25 blur-[70px]"
          style={{ background: b, ...p2 }}
        />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(20,20,24,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,24,0.04) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
      </div>
    )
  }

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden bg-charcoal ${className}`}>
      <div
        className="absolute h-[70%] w-[70%] rounded-full opacity-70 blur-[70px]"
        style={{ background: a, ...p1 }}
      />
      <div
        className="absolute h-[60%] w-[60%] rounded-full opacity-50 blur-[80px]"
        style={{ background: b, ...p2 }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 3px)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-void" />
    </div>
  )
}
