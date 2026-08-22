import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Intro } from './components/intro/Intro'
import { ProfilePicker } from './components/profiles/ProfilePicker'
import { CustomCursor } from './components/cursor/CustomCursor'
import { Grain } from './components/effects/Grain'
import { SpotlightGlow } from './components/effects/SpotlightGlow'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { Nav } from './components/nav/Nav'
import { Hero } from './components/hero/Hero'
import { Work } from './components/sections/Work'
import { Certificates } from './components/sections/Certificates'
import { About } from './components/sections/About'
import { Stack } from './components/sections/Stack'
import { FinalCTA } from './components/sections/FinalCTA'
import { CaseStudy } from './components/caseStudy/CaseStudy'
import { projects } from './data/content'
import { useLenis } from './lib/useLenis'
import { useProjectRoute } from './lib/useProjectRoute'
import { scrollToSection } from './lib/lenisStore'

const INTRO_KEY = 'hk_intro_seen'
const PROFILE_KEY = 'hk_profile_seen'

type Phase = 'intro' | 'profiles' | 'site'

function initialPhase(): Phase {
  if (typeof window === 'undefined') return 'site'
  if (!window.sessionStorage.getItem(INTRO_KEY)) return 'intro'
  if (!window.sessionStorage.getItem(PROFILE_KEY)) return 'profiles'
  return 'site'
}

export default function App() {
  const [phase, setPhase] = useState<Phase>(initialPhase)
  const { slug: activeSlug, open: openProject, close: closeProject } = useProjectRoute()

  const overlayOpen = phase !== 'site'
  useLenis(!overlayOpen)

  useEffect(() => {
    document.body.style.overflow = overlayOpen ? 'hidden' : ''
  }, [overlayOpen])

  function finishIntro() {
    window.sessionStorage.setItem(INTRO_KEY, '1')
    setPhase(window.sessionStorage.getItem(PROFILE_KEY) ? 'site' : 'profiles')
  }

  function playIntro() {
    setPhase('intro')
  }

  function openProfiles() {
    setPhase('profiles')
  }

  function selectProfile(target: string) {
    window.sessionStorage.setItem(PROFILE_KEY, '1')
    setPhase('site')
    scrollToSection(target)
  }

  function skipProfiles() {
    window.sessionStorage.setItem(PROFILE_KEY, '1')
    setPhase('site')
  }

  const activeProject = projects.find((p) => p.slug === activeSlug) ?? null
  const activeIndex = activeProject ? projects.indexOf(activeProject) : 0

  return (
    <>
      <CustomCursor />
      <SpotlightGlow />
      <Grain />
      <ScrollProgress />

      <Nav onOpenProfiles={openProfiles} />

      <main>
        <Hero onPlayIntro={playIntro} />
        <Work onOpen={openProject} />
        <Certificates />
        <About />
        <Stack />
        <FinalCTA />
      </main>

      <AnimatePresence>
        {activeProject && <CaseStudy key={activeProject.slug} project={activeProject} index={activeIndex} onClose={closeProject} />}
      </AnimatePresence>

      <AnimatePresence>
        {phase === 'profiles' && <ProfilePicker key="profiles" onSelect={selectProfile} onSkip={skipProfiles} />}
      </AnimatePresence>

      <AnimatePresence>{phase === 'intro' && <Intro key="intro" onComplete={finishIntro} />}</AnimatePresence>
    </>
  )
}
