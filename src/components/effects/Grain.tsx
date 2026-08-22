/**
 * Full-viewport cinematic film-grain overlay. Static texture, animated
 * subtly via a CSS keyframe (globally neutralised under
 * prefers-reduced-motion in index.css).
 */
export function Grain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] opacity-[0.05] mix-blend-soft-light animate-grain"
    >
      <svg width="100%" height="100%">
        <filter id="grainFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grainFilter)" />
      </svg>
    </div>
  )
}
