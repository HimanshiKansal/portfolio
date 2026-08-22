import { useCallback, useEffect, useState } from 'react'

export type SectionKey = 'work' | 'certificates' | 'about' | 'stack' | 'contact'

const SECTION_KEYS: SectionKey[] = ['work', 'certificates', 'about', 'stack', 'contact']

export interface AppRoute {
  section: SectionKey | null
  projectSlug: string | null
}

/**
 * Parses the whole app's URL scheme in one place:
 *   /                 -> homepage, nothing open
 *   /<section>        -> that section's panel open
 *   /work/<slug>       -> Work panel open, with a project case study on top
 */
export function parseRoute(pathname: string): AppRoute {
  const workSlug = pathname.match(/^\/work\/([a-z0-9-]+)\/?$/i)
  if (workSlug) return { section: 'work', projectSlug: workSlug[1] }

  const clean = (pathname.replace(/\/+$/, '') || '/').toLowerCase()
  const key = clean.slice(1)
  if ((SECTION_KEYS as string[]).includes(key)) return { section: key as SectionKey, projectSlug: null }

  return { section: null, projectSlug: null }
}

/**
 * Single history-backed router for the whole app: section panels AND the
 * project case-study route nested inside the Work panel. Replaces the old
 * scroll-to-section navigation and the standalone project-only router —
 * there's exactly one source of truth for "what's open right now."
 */
export function useAppRoute() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : { section: null, projectSlug: null },
  )

  useEffect(() => {
    const onPop = () => setRoute(parseRoute(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const openSection = useCallback((section: SectionKey) => {
    window.history.pushState({}, '', `/${section}`)
    setRoute({ section, projectSlug: null })
  }, [])

  const closeSection = useCallback(() => {
    window.history.pushState({}, '', '/')
    setRoute({ section: null, projectSlug: null })
  }, [])

  const openProject = useCallback((slug: string) => {
    window.history.pushState({}, '', `/work/${slug}`)
    setRoute({ section: 'work', projectSlug: slug })
  }, [])

  /** Closing a case study returns to the Work panel, not all the way home. */
  const closeProject = useCallback(() => {
    window.history.pushState({}, '', '/work')
    setRoute({ section: 'work', projectSlug: null })
  }, [])

  return { ...route, openSection, closeSection, openProject, closeProject }
}
