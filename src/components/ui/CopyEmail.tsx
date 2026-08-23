import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MagneticButton } from './MagneticButton'
import { copyText } from '../../lib/copyText'

interface CopyEmailProps {
  email: string
  /** Label before the click. */
  idleLabel?: string
  variant?: 'primary' | 'ghost'
  className?: string
  /** Rendered in the same row as the copy button (the GitHub / LinkedIn
   *  buttons), so the address line below centres under the whole group
   *  rather than under one lopsided button. */
  trailing?: ReactNode
}

const EASE = [0.16, 1, 0.3, 1] as const
const REVERT_MS = 2400

function CopyIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect x="4.6" y="4.6" width="8" height="8" rx="1.6" stroke="currentColor" strokeWidth="1.3" />
      <path d="M9.4 1.4H3a1.6 1.6 0 00-1.6 1.6v6.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2 7.4l3.2 3.2L12 3.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

type State = 'idle' | 'copied' | 'failed'

/**
 * "Email Me" as a copy-to-clipboard action rather than a mailto: link.
 *
 * mailto: is a coin flip — on a desktop with no mail client configured it
 * either does nothing or hijacks the page into an unwanted handler. Copying
 * the address always works and is what most people actually want. The address
 * is also printed in full underneath, so it's readable (and selectable) without
 * anyone having to click at all, and there's a real mailto: alongside for
 * people who do want their mail app.
 *
 * The confirmation is announced via aria-live, so the state change isn't
 * purely visual.
 */
export function CopyEmail({ email, idleLabel = 'Email Me', variant = 'primary', className = '', trailing }: CopyEmailProps) {
  const [state, setState] = useState<State>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function handleCopy() {
    const ok = await copyText(email)
    setState(ok ? 'copied' : 'failed')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), REVERT_MS)
  }

  const label = state === 'copied' ? 'Email copied' : state === 'failed' ? 'Press Ctrl+C' : idleLabel

  return (
    <div className={`flex flex-col items-center gap-5 ${className}`}>
      <div className="flex flex-wrap items-center justify-center gap-4">
      <MagneticButton
        onClick={handleCopy}
        variant={variant}
        cursor="link"
        ariaLabel={`Copy email address ${email} to clipboard`}
      >
        {/* Reserves the width of the WIDEST label ("Email copied" / "Press Ctrl+C"),
            so the pill doesn't visibly jump as the label swaps mid-animation. */}
        <span className="relative flex min-w-[8.5rem] items-center justify-center gap-2.5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={state}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="flex items-center gap-2.5"
            >
              {state === 'copied' ? <CheckIcon /> : <CopyIcon />}
              {label}
            </motion.span>
          </AnimatePresence>
        </span>
      </MagneticButton>
      {trailing}
      </div>

      {/* the address itself — readable and selectable without clicking anything */}
      <span className="flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={handleCopy}
          data-cursor="link"
          className="select-all font-body text-sm text-mist transition-colors hover:text-off-white"
        >
          {email}
        </button>
        <AnimatePresence>
          {state !== 'idle' && (
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.24, ease: EASE }}
              className="font-body text-[11px] font-semibold tracking-[0.18em] text-violet uppercase"
            >
              {state === 'copied' ? 'Copied to clipboard' : 'Copy failed — select and copy'}
            </motion.span>
          )}
        </AnimatePresence>
      </span>

      {/* announced to screen readers, which don't see the colour/icon change */}
      <span aria-live="polite" className="sr-only">
        {state === 'copied' ? `Email address ${email} copied to clipboard` : ''}
      </span>
    </div>
  )
}
