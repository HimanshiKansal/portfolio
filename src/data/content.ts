/**
 * SINGLE SOURCE OF TRUTH — everything real, personal or project-specific lives here.
 *
 * Nothing in the components below invents facts, metrics or technologies.
 * Fields marked TODO are intentionally left empty until the real information
 * is provided — the UI is written to gracefully omit empty sections rather
 * than render placeholder / fabricated copy.
 */

export const profile = {
  name: 'Himanshi Kansal',
  nameParts: ['HIMANSHI', 'KANSAL'],
  role: 'Software Developer',
  tagline: 'A Developer. A Builder. A Problem Solver.',
  positioning:
    'Building intelligent products at the intersection of software, AI and thoughtful design.',
  email: 'hiloo1423@gmail.com',
  // TODO — share these and they'll go live in the nav, footer and final section.
  github: '',
  linkedin: '',
  // Editorial statement for the About section — provided by you.
  aboutStatement: ['Currently building.', 'Constantly learning.', 'Obsessed with turning ideas into products.'],
  // TODO — one or two lines on education / current focus, in your own words.
  // Left empty on purpose: the About section simply omits this line until it's real.
  focus: [] as string[],
} as const

export type ProjectCategory = 'ai' | 'engineering' | 'finance'

export interface CaseStudySection {
  problem: string
  whyItMatters: string
  idea: string
  /** TODO — how it was actually built (architecture / approach). Empty until confirmed. */
  howIBuilt: string
  /** TODO — real, specific feature bullets. */
  keyFeatures: string[]
  /** TODO — concrete AI/ML techniques actually used, if any. */
  aiIntelligence: string
  /** TODO — concrete UI/UX decisions worth calling out. */
  uiProductExperience: string
  /** TODO — real challenges encountered. */
  challenges: string
  /** TODO — real, honest outcome/status (e.g. in development, deployed, academic project). */
  outcome: string
}

export interface Project {
  slug: string
  title: string
  tagline: string
  categories: ProjectCategory[]
  /** Confirmed technologies for this project — subset of stack.ts ids. Empty until confirmed. */
  tech: string[]
  accent: [string, string]
  links: {
    /** TODO */
    demo?: string
    /** TODO */
    github?: string
  }
  caseStudy: CaseStudySection
}

export const projects: Project[] = [
  {
    slug: 'trustbuy-ai',
    title: 'TrustBuy AI',
    tagline: 'Adaptive AI Purchase Intelligence Platform',
    categories: ['ai'],
    tech: [],
    accent: ['#7c6cf0', '#2a2450'],
    links: {},
    caseStudy: {
      problem:
        'Most purchase decisions are still guided by static, one-size-fits-all recommendations — the same suggestions regardless of context, intent or timing.',
      whyItMatters:
        'A platform that reasons about purchase intent rather than just reacting to it has a real chance at being more useful, and more trustworthy, than a standard recommendation feed.',
      idea:
        'TrustBuy AI is built around adaptive intelligence for purchase decisions — a system that adjusts its guidance as intent and context change, rather than treating every visit the same way.',
      howIBuilt: '',
      keyFeatures: [],
      aiIntelligence: '',
      uiProductExperience: '',
      challenges: '',
      outcome: '',
    },
  },
  {
    slug: 'emotion-aware-financial-companion',
    title: 'Emotion-Aware Financial Companion',
    tagline: 'Finance, designed around how Gen-Z actually feels about money',
    categories: ['ai', 'finance'],
    tech: [],
    accent: ['#5fb8dd', '#20304a'],
    links: {},
    caseStudy: {
      problem:
        'Most finance apps treat every user as a spreadsheet — ignoring the stress, anxiety and avoidance that shape how younger users actually engage with money.',
      whyItMatters:
        'For a generation that often disengages from money management out of overwhelm, a product that acknowledges emotional context can meet people where they actually are.',
      idea:
        'An intelligent finance companion designed around emotional context — built specifically with Gen-Z users in mind, rather than adapting a legacy finance product for a younger audience.',
      howIBuilt: '',
      keyFeatures: [],
      aiIntelligence: '',
      uiProductExperience: '',
      challenges: '',
      outcome: '',
    },
  },
  {
    slug: 'enterprise-expense-tracker',
    title: 'Enterprise Expense Tracker & Fund Manager',
    tagline: 'Full-stack financial management, built for organizations',
    categories: ['engineering', 'finance'],
    tech: [],
    accent: ['#c9c7d6', '#1a1a20'],
    links: {},
    caseStudy: {
      problem:
        'Organizations need expense and fund management that multiple roles can trust at once — visibility for admins, control for approvers, and a clear trail for audits.',
      whyItMatters:
        'Financial tooling that gets access and accountability wrong either locks people out of doing their jobs, or opens the door to unreviewed spending.',
      idea:
        'A full-stack financial management platform built around role-based access, dashboards for visibility, and audit logging so every action is accounted for.',
      howIBuilt: '',
      keyFeatures: [],
      aiIntelligence: '',
      uiProductExperience: '',
      challenges: '',
      outcome: '',
    },
  },
]

export interface Certificate {
  title: string
  issuer: string
  date: string
  /** TODO */
  credentialUrl?: string
}

// TODO — add your real certificates/credentials here, e.g.
// { title: 'Certificate Name', issuer: 'Issuing Org', date: '2025', credentialUrl: 'https://...' }
// Left empty on purpose — the Certificates section shows an honest "coming soon"
// state rather than inventing credentials.
export const certificates: Certificate[] = []

export interface StackNode {
  id: string
  label: string
  /** Project slugs this technology has actually been used in — TODO, empty until confirmed. */
  projects: string[]
}

export const stack: StackNode[] = [
  { id: 'java', label: 'Java', projects: [] },
  { id: 'cpp', label: 'C++', projects: [] },
  { id: 'javascript', label: 'JavaScript', projects: [] },
  { id: 'react', label: 'React', projects: [] },
  { id: 'nodejs', label: 'Node.js', projects: [] },
  { id: 'python', label: 'Python', projects: [] },
  { id: 'aiml', label: 'AI / ML', projects: [] },
  { id: 'sql', label: 'SQL', projects: [] },
  { id: 'git', label: 'Git', projects: [] },
]

export const nav = [
  { label: 'Home', href: 'home' },
  { label: 'Work', href: 'work' },
  { label: 'Certificates', href: 'certificates' },
  { label: 'About', href: 'about' },
  { label: 'Stack', href: 'stack' },
  { label: 'Contact', href: 'contact' },
] as const

export type ProfileIcon = 'projects' | 'certificates' | 'about' | 'stack' | 'contact'

export interface ProfileOption {
  id: string
  label: string
  description: string
  target: string
  icon: ProfileIcon
}

/** Netflix-style "choose a profile" tiles — each one is a destination, not a person. */
export const profiles: ProfileOption[] = [
  { id: 'projects', label: 'Projects', description: 'See the work', target: 'work', icon: 'projects' },
  { id: 'certificates', label: 'Certificates', description: 'Credentials & training', target: 'certificates', icon: 'certificates' },
  { id: 'about', label: 'About', description: 'The person behind it', target: 'about', icon: 'about' },
  { id: 'stack', label: 'Stack', description: 'Tools & technologies', target: 'stack', icon: 'stack' },
  { id: 'contact', label: 'Contact', description: "Let's talk", target: 'contact', icon: 'contact' },
]
