import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../../lib/useReducedMotion'

interface TextRevealProps {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  className?: string
  /** stagger delay between words, seconds */
  stagger?: number
  delay?: number
  once?: boolean
}

/**
 * Word-by-word masked reveal — each word rises out of a clipped box.
 * Used for editorial headlines throughout the site.
 */
export function TextReveal({
  text,
  as = 'span',
  className = '',
  stagger = 0.045,
  delay = 0,
  once = true,
}: TextRevealProps) {
  const reducedMotion = usePrefersReducedMotion()
  const words = text.split(' ')
  const Tag = motion[as]

  if (reducedMotion) {
    const Plain = as
    return <Plain className={className}>{text}</Plain>
  }

  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.15em] align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '110%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once, amount: 0.6 }}
            transition={{
              duration: 0.85,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + i * stagger,
            }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
