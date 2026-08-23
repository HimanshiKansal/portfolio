/**
 * SINGLE SOURCE OF TRUTH — everything real, personal or project-specific lives here.
 *
 * Nothing in the components below invents facts, metrics or technologies.
 * Fields marked TODO are intentionally left empty until the real information
 * is provided — the UI is written to gracefully omit empty sections rather
 * than render placeholder / fabricated copy.
 */

import type { SectionKey } from '../lib/useAppRoute'

export const profile = {
  name: 'Himanshi Kansal',
  nameParts: ['HIMANSHI', 'KANSAL'],
  role: 'Software Developer',
  tagline: 'A Developer. A Builder. A Problem Solver.',
  roleTags: ['Software Developer', 'AI Builder', 'Creative Technologist'],
  currentlyBuilding: 'TrustBuy AI',
  positioning:
    'Building intelligent products at the intersection of software, AI and thoughtful design.',
  email: 'himanshi.kansal@bcah.christuniversity.in',
  github: 'https://github.com/Himanshik23',
  linkedin: 'https://www.linkedin.com/in/himanshi-kansal-ag/',
  // Editorial statement for the About section — provided by you.
  aboutStatement: ['Currently building.', 'Constantly learning.', 'Obsessed with turning ideas into products.'],
  // A couple of flowing paragraphs (not bullets) for the "Story So Far" —
  // synthesized from the resume, kept in the site's voice.
  story: [
    'BCA student at CHRIST (Deemed to be University), Bengaluru, building toward software and front-end development roles through a mix of coursework, an internship, and independent projects — not one or the other.',
    'That included a Front-End Developer internship at IBM India, where responsive UI work for the Enhanced Ancillary Vendor Repository turned into real, shipped components — built in HTML, CSS and JavaScript, tested across devices, and built alongside developers and designers rather than in isolation.',
  ],
  /**
   * Portrait. Drop the real file at public/profile.jpg and it appears
   * automatically — <Portrait> falls back to a designed HK monogram if the
   * file isn't there, so this never renders as a broken image.
   */
  photo: '/profile.jpg',
  location: 'Bengaluru, India',
  // Credits-style facts for the About section — sourced from the resume, kept to
  // short, editorial lines rather than a CV dump.
  focus: [
    { label: 'Education', detail: 'BCA in Computer Applications, CHRIST (Deemed to be University) — Bengaluru, Class of 2027' },
    { label: 'Internship', detail: 'Front-End Developer Intern, IBM India — shipped production UI for an enterprise vendor platform' },
    { label: 'Leading', detail: 'Code Craft at Labyrinth, the Computer Science club at CHRIST' },
    { label: 'Volunteering', detail: 'Operations at CAPS Club and as a Digital Mission Trainer, CHRIST' },
    { label: 'Recognition', detail: '1st place, TechLeons Technical Competition — CHRIST (Deemed to be University)' },
  ],
} as const

export type ProjectCategory = 'ai' | 'engineering' | 'finance'

export interface CaseStudySection {
  /** All fields optional — a freshly-added project may only have a title so far. */
  problem?: string
  whyItMatters?: string
  idea?: string
  howIBuilt?: string
  keyFeatures?: string[]
  aiIntelligence?: string
  uiProductExperience?: string
  challenges?: string
  outcome?: string
}

export interface Project {
  slug: string
  title: string
  /** Optional — omitted on the card/case-study hero until there's real copy. */
  tagline?: string
  categories: ProjectCategory[]
  /** Year and/or status, shown as small card metadata. Omitted when unknown. */
  timeline?: string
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
    timeline: 'In development · 2026',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Celery', 'Redis', 'Qdrant', 'Next.js', 'TypeScript', 'Claude API'],
    accent: ['#7c6cf0', '#2a2450'],
    links: {},
    caseStudy: {
      problem:
        'Most purchase decisions are still guided by static, one-size-fits-all recommendations — the same suggestions regardless of context, intent or timing.',
      whyItMatters:
        'A platform that reasons about purchase intent rather than just reacting to it has a real chance at being more useful, and more trustworthy, than a standard recommendation feed.',
      idea:
        'TrustBuy AI is built around adaptive intelligence for purchase decisions — a system that adjusts its guidance as intent and context change, rather than treating every visit the same way.',
      howIBuilt:
        'A FastAPI backend in Python handles scanning and verification, using Celery and Redis for background job processing and Qdrant for vector search, with PostgreSQL as the system of record. A Next.js and TypeScript frontend integrates the Claude API to turn raw scan data into real-time trust scores, scan verdicts and automated dispute letters.',
      keyFeatures: [
        'Detects fraudulent ads, websites and sellers before a purchase is made',
        'Real-time trust scores and scan verdicts generated via the Claude API',
        'Automated dispute letters — itemized evidence instead of a single opaque score',
      ],
      aiIntelligence:
        'Claude API calls turn raw scan signals into human-readable trust scores and verdicts, and draft the itemized evidence behind each dispute letter — replacing a single opaque score with a reasoned, auditable case.',
      uiProductExperience:
        'The flow stays simple end to end: a URL or listing in, a trust score and itemized evidence out, with the reasoning always visible instead of hidden behind a single number.',
      challenges: '',
      outcome: 'In active development since May 2026.',
    },
  },
  {
    slug: 'emotion-aware-financial-companion',
    title: 'Emotion-Aware Financial Companion',
    tagline: 'Finance, designed around how Gen-Z actually feels about money',
    categories: ['ai', 'finance'],
    timeline: 'Jan – Mar 2026',
    tech: ['Python', 'NLP', 'Large Language Models (LLMs)'],
    accent: ['#5fb8dd', '#20304a'],
    links: {},
    caseStudy: {
      problem:
        'Most finance apps treat every user as a spreadsheet — ignoring the stress, anxiety and avoidance that shape how younger users actually engage with money.',
      whyItMatters:
        'For a generation that often disengages from money management out of overwhelm, a product that acknowledges emotional context can meet people where they actually are.',
      idea:
        'An intelligent finance companion designed around emotional context — built specifically with Gen-Z users in mind, rather than adapting a legacy finance product for a younger audience.',
      howIBuilt:
        'The engine underneath is an NLP-based conversational system in Python, using large language models for emotion classification, sentiment analysis and context-aware response generation. An adaptive conversation pipeline adjusts each response in real time based on the detected emotional state, rather than following a fixed script.',
      keyFeatures: [
        'Real-time emotion classification and sentiment analysis on user input',
        'Context-aware response generation instead of scripted replies',
        'An adaptive pipeline that personalizes each response as detected emotion changes',
      ],
      aiIntelligence:
        "Large language models drive both the emotion classification and the response generation, so the system reacts to how something is said, not just what it asks — adjusting tone and content to the user's emotional state in real time.",
      uiProductExperience: '',
      challenges: '',
      outcome: 'Built between January and March 2026.',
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
  // The four below are newly added — title only for now. Tagline, categories,
  // tech and case-study detail are intentionally omitted rather than guessed;
  // the card and case study render gracefully with just a title until real
  // information (and links) comes in.
  {
    slug: 'ai-ares-hackathon',
    title: 'ARES — Adaptive Rescue & Exploration System',
    tagline: 'Two AI agents that explore, reason, and rescue in an environment that keeps changing',
    categories: ['ai'],
    timeline: 'Hackathon · Aug 2026',
    tech: ['Python', 'Multi-Agent Systems', 'A* Search', 'Heuristic Search', 'Propositional Logic', 'First-Order Logic', 'Dynamic Replanning'],
    accent: ['#9b6cf0', '#241a3d'],
    links: { github: 'https://github.com/Himanshik23/AI-ARES-Hackathon' },
    caseStudy: {
      problem:
        'A rescue environment does not hold still. Hazards are discovered mid-mission, safe routes stop being safe, and a plan that was optimal a moment ago can walk an agent straight into danger.',
      whyItMatters:
        'Single-agent search assumes a map you already have. Real search-and-rescue starts with almost no map at all — so the interesting problem is not finding a path, it is deciding what you know well enough to act on.',
      idea:
        'Split the job across two cooperating agents: one whose purpose is to learn the environment, and one whose purpose is to act on what has been learned — with a shared knowledge base as the only thing between them.',
      howIBuilt:
        'Built in Python. A Scout Agent explores the grid, detects hazards, and writes what it finds into a shared knowledge base. A Rescue Agent reads that knowledge, reasons about which cells are safe, and plans a route with A* over the discovered map — replanning dynamically whenever the scout reports something that invalidates the current route. Environment, agents, planning, reasoning and inter-agent messaging each live in their own module.',
      keyFeatures: [
        'Scout Agent — explores, detects hazards, and updates shared knowledge',
        'Rescue Agent — plans safe routes and adapts when conditions change',
        'A shared knowledge base as the single channel between the two agents',
        'Dynamic replanning instead of one fixed route computed up front',
      ],
      aiIntelligence:
        'The reasoning is explicit rather than learned: propositional and first-order logic over the shared knowledge base decide what counts as known-safe, and A* with a heuristic turns that into a route. Every decision can be traced back to something the scout actually observed.',
      uiProductExperience: '',
      challenges: '',
      outcome: 'Built for a hackathon in August 2026. Source is public on GitHub, with architecture, complexity and PEAS write-ups alongside the code.',
    },
  },
  {
    slug: 'wumpus-world',
    title: 'Wumpus World — Intelligent Agent Simulation',
    tagline: 'A knowledge-based agent that reasons its way through a cave it cannot see',
    categories: ['ai'],
    timeline: 'Aug 2026',
    tech: ['Python', 'Propositional Logic', 'Breadth-First Search', 'Knowledge Representation'],
    accent: ['#d9a253', '#2e2113'],
    links: { github: 'https://github.com/Himanshik23/Wumpus-World' },
    caseStudy: {
      problem:
        'The agent never sees the cave. It gets five local percepts — breeze, stench, glitter, bump, scream — and has to find the gold and get back out without ever knowingly stepping into a pit or onto a live Wumpus.',
      whyItMatters:
        'It is the classic teaching problem for logical inference under uncertainty, and a genuinely honest test of agent design: guessing gets the agent killed, so the reasoning has to actually hold up.',
      idea:
        'Implement the full agent architecture rather than just the search — a physical environment, a reasoning knowledge base, a path planner, and an agent that ties the three together into autonomous behaviour.',
      howIBuilt:
        'A modular Python build: an Environment class holds the randomly generated 6x6 cave, hazards and rules; a KnowledgeBase does propositional-style inference to mark cells safe or unsafe; BFS plans optimal routes across cells already proven safe; and the Agent loop decides between exploring, shooting, grabbing and climbing out. Standard library only — no framework doing the thinking.',
      keyFeatures: [
        'Randomly generated 6x6 cave with a guaranteed-safe starting region',
        'Percept-driven inference — the agent maps the cave from breeze and stench alone',
        'BFS route planning across proven-safe cells only',
        'Full game rules: arrow mechanics, facing and turning, scoring, win/lose evaluation',
      ],
      aiIntelligence:
        'The knowledge base is the whole point. Each percept narrows what is possible, and the agent only moves onto a cell it can prove is safe — the difference between a search algorithm and an agent that reasons.',
      uiProductExperience: '',
      challenges: '',
      outcome: 'Built in August 2026. Public on GitHub with a documented module breakdown and a sample run.',
    },
  },
  {
    slug: 'campusbuzz',
    title: 'CampusBuzz',
    categories: [],
    tech: [],
    accent: ['#5fd0d8', '#153035'],
    links: {},
    caseStudy: {},
  },
  {
    slug: 'pvfpe',
    title: 'PVFPE',
    categories: [],
    tech: [],
    accent: ['#8f8fae', '#1c1c26'],
    links: {},
    caseStudy: {},
  },
  {
    slug: 'moodmint',
    title: 'MoodMint',
    categories: [],
    tech: [],
    accent: ['#5ed9a8', '#123227'],
    links: {},
    caseStudy: {},
  },
]

export interface Certificate {
  title: string
  issuer: string
  date: string
  /** Local copy of the real certificate — served from /public/certificates. */
  credentialUrl?: string
}

export interface CertificatePreview {
  /** Small JPEG for the grid. */
  thumb: string
  /** Large JPEG for the lightbox. */
  full: string
}

/**
 * Every source document in public/certificates has a rendered JPEG preview
 * beside it — thumb/ for the grid, full/ for the lightbox — generated from
 * the original file (page 1, for the PDFs). Derived rather than hand-listed
 * so a new certificate only ever needs its source file adding once.
 */
export function certificatePreview(certificate: Certificate): CertificatePreview | null {
  const stem = certificate.credentialUrl?.replace(/^\/certificates\//, '').replace(/\.[^./]+$/, '')
  if (!stem) return null
  return { thumb: `/certificates/thumb/${stem}.jpg`, full: `/certificates/full/${stem}.jpg` }
}

// Real certificates — files live in public/certificates. Newest first.
export const certificates: Certificate[] = [
  {
    title: 'Python Foundation Certification',
    issuer: 'Infosys Springboard',
    date: 'June 2026',
    credentialUrl: '/certificates/python-foundation-certification-infosys.pdf',
  },
  {
    title: 'Practical GenAI: Basics, Tools, Use Cases, Ethics, Future',
    issuer: 'Infosys Springboard',
    date: 'July 2026',
    credentialUrl: '/certificates/practical-genai-infosys.pdf',
  },
  {
    title: 'Practical GenAI: Basics, Tools, Use Cases, Ethics, Future',
    issuer: 'Udemy',
    date: 'July 2026',
    credentialUrl: '/certificates/practical-genai-udemy.pdf',
  },
  {
    title: 'AWS Academy Graduate — Cloud Foundations',
    issuer: 'AWS Academy',
    date: 'July 2026',
    credentialUrl: '/certificates/aws-academy-cloud-foundations.pdf',
  },
  {
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    date: 'March 2026',
    credentialUrl: '/certificates/claude-code-in-action.pdf',
  },
  {
    title: 'Gamecraft: Android Mobile App Development Workshop',
    issuer: 'Dept. of Computer Science, CHRIST (Deemed to be University)',
    date: 'September 2025',
    credentialUrl: '/certificates/gamecraft-android-workshop.png',
  },
  {
    title: 'INTERFACE 2025 — Certificate of Appreciation',
    issuer: 'Dept. of Computer Science, CHRIST (Deemed to be University)',
    date: 'August 2025',
    credentialUrl: '/certificates/interface-2025-volunteer.jpg',
  },
  {
    title: 'Regional Faculty Workshops — Certificate of Volunteering',
    issuer: 'IEEE Bangalore Section & IEEE SB CHRIST',
    date: 'July 2025',
    credentialUrl: '/certificates/ieee-regional-faculty-workshops.jpg',
  },
  {
    title: 'CAPS Credit Course — Volunteer for Operations',
    issuer: 'CAPS, CHRIST (Deemed to be University)',
    date: '2025–26',
    credentialUrl: '/certificates/caps-volunteer-certificate.pdf',
  },
  {
    title: 'IEEE Student Member — Bangalore Section',
    issuer: 'IEEE',
    date: '2025',
    credentialUrl: '/certificates/ieee-student-member.pdf',
  },
  {
    title: 'Inohax 2.0 — Hackathon Participation',
    issuer: 'Inovact Pvt Ltd',
    date: 'May 2025',
    credentialUrl: '/certificates/inohax-2-hackathon.pdf',
  },
  {
    title: 'Programming in Core Java',
    issuer: 'Infosys Springboard',
    date: 'December 2024',
    credentialUrl: '/certificates/programming-in-core-java-infosys.pdf',
  },
  {
    title: 'Golden Era Graphics: Indian Design in Retro Advertising Posters',
    issuer: 'MESTA Design Lab · VINYASA 2024, CHRIST (Deemed to be University)',
    date: 'September 2024',
    credentialUrl: '/certificates/vinyasa-golden-era-graphics-workshop.pdf',
  },
  {
    title: 'C Programming Course',
    issuer: 'Infosys Springboard',
    date: 'July 2024',
    credentialUrl: '/certificates/c-programming-course-infosys.pdf',
  },
]

export interface StackNode {
  id: string
  label: string
  /** Project slugs this technology has actually been used in — TODO, empty until confirmed. */
  projects: string[]
}

export const stack: StackNode[] = [
  { id: 'java', label: 'Java', projects: [] },
  { id: 'cpp', label: 'C++', projects: [] },
  { id: 'javascript', label: 'JavaScript', projects: ['trustbuy-ai'] },
  { id: 'react', label: 'React', projects: ['trustbuy-ai'] },
  { id: 'nodejs', label: 'Node.js', projects: [] },
  { id: 'python', label: 'Python', projects: ['trustbuy-ai', 'emotion-aware-financial-companion', 'ai-ares-hackathon', 'wumpus-world'] },
  { id: 'aiml', label: 'AI / ML', projects: ['trustbuy-ai', 'emotion-aware-financial-companion', 'ai-ares-hackathon', 'wumpus-world'] },
  { id: 'sql', label: 'SQL', projects: ['trustbuy-ai'] },
  { id: 'git', label: 'Git', projects: [] },
]

export const nav = [
  { label: 'Home', href: 'home', num: '00' },
  { label: 'Work', href: 'work', num: '01' },
  { label: 'Certificates', href: 'certificates', num: '02' },
  { label: 'About', href: 'about', num: '03' },
  { label: 'Stack', href: 'stack', num: '04' },
  { label: 'Contact', href: 'contact', num: '05' },
] as const

export type ProfileIcon = 'projects' | 'certificates' | 'about' | 'stack' | 'contact'

export interface ProfileOption {
  id: string
  label: string
  description: string
  target: SectionKey
  icon: ProfileIcon
  accent: string
}

/** The entry screen's destination tiles — each one is a place in the portfolio, not a person. */
export const profiles: ProfileOption[] = [
  { id: 'projects', label: 'Projects', description: 'See the work', target: 'work', icon: 'projects', accent: '#8b7bff' },
  { id: 'certificates', label: 'Certificates', description: 'Credentials & training', target: 'certificates', icon: 'certificates', accent: '#f2778f' },
  { id: 'about', label: 'About', description: 'The person behind it', target: 'about', icon: 'about', accent: '#4fb3e8' },
  { id: 'stack', label: 'Stack', description: 'Tools & technologies', target: 'stack', icon: 'stack', accent: '#9b87f5' },
  { id: 'contact', label: 'Contact', description: "Let's talk", target: 'contact', icon: 'contact', accent: '#c77da6' },
]
