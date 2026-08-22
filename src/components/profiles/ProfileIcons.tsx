import type { ProfileIcon } from '../../data/content'

const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

function Projects() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" {...common}>
      <rect x="4" y="4" width="8.5" height="8.5" rx="1.5" />
      <rect x="15.5" y="4" width="8.5" height="8.5" rx="1.5" />
      <rect x="4" y="15.5" width="8.5" height="8.5" rx="1.5" />
      <rect x="15.5" y="15.5" width="8.5" height="8.5" rx="1.5" />
    </svg>
  )
}

function Certificates() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" {...common}>
      <circle cx="14" cy="10.5" r="7.5" />
      <path d="M9.5 16.5L7.5 25l6.5-3 6.5 3-2-8.5" />
    </svg>
  )
}

function About() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" {...common}>
      <circle cx="14" cy="9.5" r="4.5" />
      <path d="M4.5 24c0-5.25 4.25-9 9.5-9s9.5 3.75 9.5 9" />
    </svg>
  )
}

function Stack() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" {...common}>
      <circle cx="7" cy="8" r="2.6" />
      <circle cx="21" cy="8" r="2.6" />
      <circle cx="14" cy="20" r="2.6" />
      <path d="M9.3 9.3L18.7 9.3M8.3 10.3L12.7 17.8M19.7 10.3L15.3 17.8" />
    </svg>
  )
}

function Contact() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" {...common}>
      <rect x="3.5" y="6.5" width="21" height="15" rx="2" />
      <path d="M4.5 8L14 15.5L23.5 8" />
    </svg>
  )
}

const icons: Record<ProfileIcon, () => React.JSX.Element> = {
  projects: Projects,
  certificates: Certificates,
  about: About,
  stack: Stack,
  contact: Contact,
}

export function ProfileIconGlyph({ icon }: { icon: ProfileIcon }) {
  const Glyph = icons[icon]
  return <Glyph />
}
