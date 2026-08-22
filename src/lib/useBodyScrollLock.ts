import { useEffect } from 'react'

let lockCount = 0

function applyLock() {
  lockCount++
  document.body.style.overflow = 'hidden'
}

function releaseLock() {
  lockCount = Math.max(0, lockCount - 1)
  if (lockCount === 0) document.body.style.overflow = ''
}

/**
 * Reference-counted body scroll lock. Plain boolean toggling breaks the
 * moment two overlays are open at once (a section panel with a case study
 * on top of it, say) — whichever unmounts first would reset overflow back
 * to visible while the other is still open. Counting fixes that.
 */
export function useBodyScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return
    applyLock()
    return () => releaseLock()
  }, [active])
}
