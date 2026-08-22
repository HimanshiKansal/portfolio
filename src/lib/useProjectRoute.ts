import { useCallback, useEffect, useState } from 'react'

function slugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/work\/([a-z0-9-]+)\/?$/i)
  return match ? match[1] : null
}

/**
 * Tiny history-backed "router" for the project case-study overlay.
 * Keeps the URL shareable (/work/<slug>) and the browser back button
 * working, without pulling in a routing library for a single deep link.
 */
export function useProjectRoute() {
  const [slug, setSlug] = useState<string | null>(() =>
    typeof window !== 'undefined' ? slugFromPath(window.location.pathname) : null,
  )

  useEffect(() => {
    const onPop = () => setSlug(slugFromPath(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const open = useCallback((nextSlug: string) => {
    window.history.pushState({}, '', `/work/${nextSlug}`)
    setSlug(nextSlug)
  }, [])

  const close = useCallback(() => {
    window.history.pushState({}, '', '/')
    setSlug(null)
  }, [])

  return { slug, open, close }
}
