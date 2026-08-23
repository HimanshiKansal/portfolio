import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Intro } from './components/intro/Intro'
import { ProfilePicker } from './components/profiles/ProfilePicker'
import { CustomCursor } from './components/cursor/CustomCursor'
import { Grain } from './components/effects/Grain'
import { SpotlightGlow } from './components/effects/SpotlightGlow'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { Nav } from './components/nav/Nav'
import { Hero } from './components/hero/Hero'
import { SectionPanel } from './components/panel/SectionPanel'
import { WorkContent } from './components/sections/Work'
import { CertificatesContent } from './components/sections/Certificates'
import { AboutContent } from './components/sections/About'
import { StackContent } from './components/sections/Stack'
import { ContactContent } from './components/sections/FinalCTA'
import { CaseStudy } from './components/caseStudy/CaseStudy'
import { projects } from './data/content'
import { useLenis } from './lib/useLenis'
import { useAppRoute, parseRoute, type SectionKey } from './lib/useAppRoute'
import { useBodyScrollLock } from './lib/useBodyScrollLock'

const INTRO_KEY = 'hk_intro_seen'
const PROFILE_KEY = 'hk_profile_seen'

type Phase = 'intro' | 'profiles' | 'site'

function initialPhase(): Phase {
  if (typeof window === 'undefined') return 'site'
  // A direct deep link (e.g. someone opens /about, or a shared case-study
  // link) jumps straight there — holding a visitor on an intro they didn't
  // ask for would be the wrong trade. Every other load opens on the intro.
  if (parseRoute(window.location.pathname).section) return 'site'
  return 'intro'
}

const SECTION_TITLES: Record<SectionKey, string> = {
  work: 'Work',
  certificates: 'Certificates',
  about: 'About',
  stack: 'Stack',
  contact: 'Contact',
}

export default function App() {
  const [phase, setPhase] = useState<Phase>(initialPhase)
  const { section, projectSlug, openSection, closeSection, openProject, closeProject } = useAppRoute()

  const introOrProfileOpen = phase !== 'site'
  useBodyScrollLock(introOrProfileOpen)
  useLenis(!introOrProfileOpen && !section)

  /** First load of a session hands off to the profile picker; later loads,
   *  where that choice has already been made, go straight to the homepage. */
  function finishIntro() {
    window.sessionStorage.setItem(INTRO_KEY, '1')
    setPhase(window.sessionStorage.getItem(PROFILE_KEY) ? 'site' : 'profiles')
  }

  function selectProfile(target: SectionKey) {
    window.sessionStorage.setItem(PROFILE_KEY, '1')
    setPhase('site')
    openSection(target)
  }

  function skipProfiles() {
    window.sessionStorage.setItem(PROFILE_KEY, '1')
    setPhase('site')
  }

  const activeProject = projectSlug ? (projects.find((p) => p.slug === projectSlug) ?? null) : null
  const activeIndex = activeProject ? projects.indexOf(activeProject) : 0

  return (
    <>
      <CustomCursor />
      <SpotlightGlow />
      <Grain />
      <ScrollProgress />

      <Nav activeSection={section} onOpenSection={openSection} onGoHome={closeSection} onOpenProfiles={() => setPhase('profiles')} />

      <main>
        <Hero onExploreWork={() => openSection('work')} onOpenContact={() => openSection('contact')} />
      </main>

      <AnimatePresence>
        {section && (
          <SectionPanel
            key={section}
            section={section}
            title={SECTION_TITLES[section]}
            onClose={closeSection}
            onNavigate={openSection}
            dismissOnEscape={!projectSlug && phase !== 'profiles'}
          >
            {section === 'work' && <WorkContent onOpen={openProject} onNavigate={openSection} />}
            {section === 'certificates' && <CertificatesContent />}
            {section === 'about' && <AboutContent />}
            {section === 'stack' && <StackContent />}
            {section === 'contact' && <ContactContent />}
          </SectionPanel>
        )}
      </AnimatePresence>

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
