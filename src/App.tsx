import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Intro } from './components/intro/Intro'
import { CustomCursor } from './components/cursor/CustomCursor'
import { Grain } from './components/effects/Grain'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { Nav } from './components/nav/Nav'
import { Hero } from './components/hero/Hero'
import { Work } from './components/sections/Work'
import { About } from './components/sections/About'
import { Stack } from './components/sections/Stack'
import { FinalCTA } from './components/sections/FinalCTA'
import { CaseStudy } from './components/caseStudy/CaseStudy'
import { projects } from './data/content'
import { useLenis } from './lib/useLenis'
import { useProjectRoute } from './lib/useProjectRoute'

const INTRO_KEY = 'hk_intro_seen'

export default function App() {
  const [introOpen, setIntroOpen] = useState(
    () => typeof window !== 'undefined' && !window.sessionStorage.getItem(INTRO_KEY),
  )
  const { slug: activeSlug, open: openProject, close: closeProject } = useProjectRoute()

  useLenis(!introOpen)

  useEffect(() => {
    document.body.style.overflow = introOpen ? 'hidden' : ''
  }, [introOpen])

  function finishIntro() {
    window.sessionStorage.setItem(INTRO_KEY, '1')
    setIntroOpen(false)
  }

  function playIntro() {
    setIntroOpen(true)
  }

  const activeProject = projects.find((p) => p.slug === activeSlug) ?? null
  const activeIndex = activeProject ? projects.indexOf(activeProject) : 0

  return (
    <>
      <CustomCursor />
      <Grain />
      <ScrollProgress />

      <Nav />

      <main>
        <Hero onPlayIntro={playIntro} />
        <Work onOpen={openProject} />
        <About />
        <Stack />
        <FinalCTA />
      </main>

      <AnimatePresence>
        {activeProject && <CaseStudy key={activeProject.slug} project={activeProject} index={activeIndex} onClose={closeProject} />}
      </AnimatePresence>

      <AnimatePresence>{introOpen && <Intro key="intro" onComplete={finishIntro} />}</AnimatePresence>
    </>
  )
}
