import { useState } from 'react'
import { motion } from 'framer-motion'
import { stack, type StackNode } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { GridOverlay } from '../effects/GridOverlay'
import { usePrefersReducedMotion } from '../../lib/useReducedMotion'

// Hand-placed, organic scatter — percentage coordinates within the field.
const NODE_POSITIONS: Record<string, { x: number; y: number; big?: boolean }> = {
  java: { x: 10, y: 22 },
  cpp: { x: 26, y: 10 },
  javascript: { x: 45, y: 20 },
  react: { x: 63, y: 8 },
  nodejs: { x: 80, y: 20 },
  python: { x: 92, y: 34 },
  aiml: { x: 50, y: 42, big: true },
  sql: { x: 20, y: 42 },
  git: { x: 72, y: 44 },
}

/** `short` is what renders on narrow screens: the full labels are nowrap pills
 *  centred on a percentage, so on a ~325px field the right-hand one ran past the
 *  (clipped) edge of the constellation. x values are nudged inward for the same
 *  reason — the anchors stay inside the field at every width. */
const PROJECT_ANCHORS: { slug: string; label: string; short: string; x: number }[] = [
  { slug: 'trustbuy-ai', label: 'TrustBuy AI', short: 'TrustBuy AI', x: 18 },
  { slug: 'emotion-aware-financial-companion', label: 'Emotion-Aware Financial Companion', short: 'Emotion-Aware', x: 50 },
  { slug: 'enterprise-expense-tracker', label: 'Enterprise Expense Tracker', short: 'Expense Tracker', x: 82 },
]

const PROJECT_Y = 88

export function StackContent() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const reducedMotion = usePrefersReducedMotion()

  const activeNode: StackNode | undefined = stack.find((n) => n.id === activeId)
  const connected = activeNode?.projects ?? []

  return (
    <div className="relative px-6 py-12 sm:px-10 sm:py-16">
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading
          eyebrow="The Toolkit"
          title="Technology, as Evidence"
          description="Hover or focus a node to see it activate — this maps to real, hands-on experience rather than a list of buzzwords."
        />

        <div className="relative mt-16 aspect-[16/12] w-full overflow-hidden rounded-2xl border border-line-dark bg-charcoal sm:aspect-[16/9]">
          <GridOverlay fade={false} opacity={0.07} color="var(--color-paper)" />
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{ background: 'radial-gradient(50% 50% at 50% 40%, rgba(139,123,255,0.18), transparent 70%)' }}
          />

          {/* connection lines */}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {stack.map((node) => {
              const pos = NODE_POSITIONS[node.id]
              if (!pos) return null
              return node.projects.map((slug) => {
                const anchor = PROJECT_ANCHORS.find((p) => p.slug === slug)
                if (!anchor) return null
                const isActive = activeId === node.id
                return (
                  <line
                    key={`${node.id}-${slug}`}
                    x1={pos.x}
                    y1={pos.y}
                    x2={anchor.x}
                    y2={PROJECT_Y}
                    stroke={isActive ? 'url(#lineGradient)' : 'transparent'}
                    strokeWidth={isActive ? 0.35 : 0}
                    vectorEffect="non-scaling-stroke"
                    style={{ transition: 'stroke-width 0.3s ease' }}
                  />
                )
              })
            })}
            <defs>
              <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#8b7bff" />
                <stop offset="100%" stopColor="#4fb3e8" />
              </linearGradient>
            </defs>
          </svg>

          {/* tech nodes */}
          {stack.map((node, i) => {
            const pos = NODE_POSITIONS[node.id]
            if (!pos) return null
            const isActive = activeId === node.id
            const isDimmed = activeId !== null && !isActive

            return (
              <motion.button
                key={node.id}
                data-cursor="link"
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 outline-none"
                onMouseEnter={() => setActiveId(node.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(node.id)}
                onBlur={() => setActiveId(null)}
                onClick={() => setActiveId((cur) => (cur === node.id ? null : node.id))}
                animate={
                  reducedMotion
                    ? undefined
                    : { y: [0, i % 2 === 0 ? -6 : 6, 0] }
                }
                transition={{ duration: 5 + (i % 4), repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
                aria-label={`${node.label}${connected.length && isActive ? ` — used in ${connected.length} project${connected.length > 1 ? 's' : ''}` : ''}`}
              >
                <motion.div
                  animate={{
                    scale: isActive ? 1.18 : isDimmed ? 0.9 : 1,
                    opacity: isDimmed ? 0.35 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className={`flex items-center justify-center rounded-full border font-body font-semibold text-paper backdrop-blur-sm ${
                    pos.big ? 'h-20 w-20 text-sm sm:h-24 sm:w-24 sm:text-base' : 'h-14 w-14 text-[11px] sm:h-16 sm:w-16 sm:text-xs'
                  } ${isActive ? 'border-violet bg-violet/20 shadow-[0_0_34px_rgba(139,123,255,0.45)]' : 'border-line-dark bg-charcoal-2/70'}`}
                >
                  {node.label}
                </motion.div>
              </motion.button>
            )
          })}

          {/* project anchors */}
          {PROJECT_ANCHORS.map((anchor) => {
            const isConnected = connected.includes(anchor.slug)
            return (
              <div
                key={anchor.slug}
                style={{ left: `${anchor.x}%`, top: `${PROJECT_Y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <motion.span
                  title={anchor.label}
                  animate={{
                    borderColor: isConnected ? '#8b7bff' : '#34343f',
                    color: isConnected ? '#f5f4f1' : '#918f9b',
                    opacity: activeId && !isConnected ? 0.4 : 1,
                  }}
                  className="block whitespace-nowrap rounded-full border bg-charcoal-2/80 px-2 py-1.5 font-body text-[10px] font-semibold tracking-wide sm:px-4 sm:text-xs"
                >
                  <span className="sm:hidden">{anchor.short}</span>
                  <span className="hidden sm:inline">{anchor.label}</span>
                </motion.span>
              </div>
            )
          })}
        </div>

        <p className="mt-6 text-center font-body text-xs text-smoke sm:text-left">
          {activeNode
            ? connected.length > 0
              ? `${activeNode.label} — connected above to where it's actually been used.`
              : `${activeNode.label} — part of the active toolkit.`
            : 'Hover, focus, or tap any node to explore the connection.'}
        </p>
      </div>
    </div>
  )
}
