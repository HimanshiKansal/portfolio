# Himanshi Kansal — Portfolio

A cinematic, streaming-platform-inspired portfolio. Built as a real production
frontend — Vite + React 19 + TypeScript, Tailwind CSS v4, Framer Motion, GSAP
(ScrollTrigger), and Lenis for smooth scroll.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run build    # production build to dist/
npm run preview  # serve the production build locally
npm run lint      # oxlint
```

## Navigation architecture

The homepage is just the Hero now — clicking a nav item doesn't scroll
anywhere. Instead it opens that section as an independent full-screen panel
("window") on top of the still-alive homepage, closer to a desktop app than
a scrolling webpage:

- **`src/lib/useAppRoute.ts`** is the single router for the whole app. It
  owns one `{ section, projectSlug }` state, parses/writes the URL
  (`/`, `/about`, `/work`, `/certificates`, `/stack`, `/contact`, and the
  pre-existing `/work/<slug>` nested inside the Work panel), and reacts to
  the browser back/forward buttons via `popstate`. `openSection`/`closeSection`
  drive panels; `openProject`/`closeProject` drive the case study nested
  inside the Work panel — closing a case study returns to the Work panel,
  not all the way home, and Escape closes exactly one layer at a time
  (`SectionPanel`'s `dismissOnEscape` prop is turned off while a case study
  is open on top of it).
- **`src/components/panel/SectionPanel.tsx`** is the one reusable "window"
  shell — dimmed/blurred homepage behind, a large inset card in front with
  its own header (title, a quick cross-panel nav, and Close) and its own
  independently-scrolling body. All five sections render through this same
  component instead of five separate modal implementations.
- **`src/lib/useBodyScrollLock.ts`** is a reference-counted scroll lock —
  plain boolean toggling breaks the moment two overlays are open at once (a
  panel with a case study on top of it), since whichever unmounts first
  would reset scroll for the other that's still open.
- Section components were refactored from full page sections into
  panel-ready content components — `WorkContent`, `AboutContent`,
  `StackContent`, `CertificatesContent` (still in their original files under
  `src/components/sections/`), and `ContactContent` (in `FinalCTA.tsx`).
  They're unaware of being inside a panel vs. a page; `App.tsx` just renders
  the right one based on `route.section`.
- The intro and profile picker are untouched, except the profile picker's
  tiles now call `openSection` instead of scrolling. A direct link to
  `/about` (or any section) skips the intro/profile flow entirely and opens
  that panel immediately.

## How the site is structured

- **Intro** (`src/components/intro`) — the full-black premiere sequence on
  first load. Runs once per browser tab (tracked in `sessionStorage`), is
  skippable, and can be replayed any time via the hero's "Play Intro" button.
  Automatically disabled for visitors with `prefers-reduced-motion` on.
- **Hero** (`src/components/hero`) — the entire homepage now: name, role,
  positioning statement, two CTAs, ambient particles, and a GSAP
  scroll-parallax on the background layers.
- **WorkContent** (`src/components/sections/Work.tsx`) — a "Continue
  Exploring" row that jumps to another panel, an All / AI + Intelligence /
  Engineering filter, and a genuinely scrollable `ProjectGrid` (real vertical
  scroll with the panel, not a hidden horizontal drag row) of `ProjectCard`s.
  Each card is a light "browser window" mockup — chrome bar, then a real
  off-white screen with the project's generative art on it — standing in for
  an actual product screenshot instead of a full-bleed abstract gradient.
- **Case study** (`src/components/caseStudy`) — the full-screen project
  detail view, nested inside the Work panel via `/work/<slug>`. Sections
  only render when there's real content for them (see the checklist below)
  rather than showing placeholder copy.
- **CertificatesContent** (`src/components/sections/Certificates.tsx`) —
  credentials, shown as verified cards once added; shows an honest "coming
  soon" state until then rather than inventing any.
- **Profile picker** (`src/components/profiles`) — a Netflix-"who's
  watching"-style screen shown once per session (after the intro, or on
  demand from the small grid icon in the nav): each "profile" is a
  destination (Projects / Certificates / About / Stack / Contact) instead of
  a person, and picking one opens that panel.
- **AboutContent** (`src/components/sections/About.tsx`) — the editorial
  "Person Behind the Code" panel: the big statement, a "Story So Far"
  narrative (education + the IBM internship, in flowing prose, sourced from
  the resume), a count-up stats strip (`projects.length`/`certificates.length`/
  `stack.length` — always accurate since it's computed, never hand-typed),
  an expanded credits list (education, internship, leadership, volunteering,
  recognition), and a photo slot that's wired up but stays hidden until
  `profile.photo` is set (see the checklist).
- **StackContent** (`src/components/sections/Stack.tsx`) — the interactive
  tech constellation. Hovering/focusing a node highlights the projects it's
  actually been used in (from `content.ts`), rather than just listing skills.
- **ContactContent** (`src/components/sections/FinalCTA.tsx`) — the closing
  "Let's Build Something" panel with the Fin. sign-off.

All personal copy lives in **`src/data/content.ts`** — nothing else in the
codebase hardcodes names, project text, or links.

## Content checklist

A few fields are intentionally left blank in `src/data/content.ts` rather
than filled with invented details — the UI gracefully omits anything empty
instead of showing placeholder text. Fill these in to unlock the rest of the
experience:

`profile.github`, `profile.linkedin` and `profile.email` are filled in. `links.demo`/`links.github` on each project are still empty — add them and the corresponding buttons appear on that project's case study.

Seven projects are listed now. Three have real detail from the resume:

- **TrustBuy AI** and **Emotion-Aware Financial Companion** have real `tech` and case-study detail; `caseStudy.challenges` is still empty for both since the resume didn't state one.
- **Enterprise Expense Tracker & Fund Manager** isn't in the resume, so its `tech`/`caseStudy` fields are still empty.
- **AI Ares Hackathon**, **CampusBuzz**, **PVFPE** and **MoodMint** were just added by name — `tagline`, `categories`, `tech` and `caseStudy` are all intentionally empty (`Project.tagline` and every field on `CaseStudySection` are optional for exactly this reason). Each renders fine with just a title and an honest "case study coming soon" state; fill in `content.ts` the same way as the other projects once you share the details/links.

`stack[].projects` — partially filled from the resume (Python, AI/ML, JavaScript, React and SQL are connected to real projects); Java, C++, Node.js and Git aren't tied to a specific project yet since nothing states where they were used. None of the four new projects are wired into the constellation yet either, for the same reason.

`certificates` is already filled in with your 14 real credentials — the source
files live in `public/certificates/` and "View Credential" opens the actual
document. Add a new one the same way: drop the file in `public/certificates/`
and add a matching entry to `certificates` in `content.ts`.

`profile.focus` and `profile.story` are filled in too, sourced from
`Himanshi_Resume1.pdf` — edit them directly in `content.ts` if you want to
change what shows.

**`profile.photo` is still empty — this is the one field a chat paste can't
fill.** There's no way for Claude to pull an image out of the conversation
and save it as a file; drop the photo into `public/` yourself (e.g.
`public/profile.jpg`) and set `profile.photo = '/profile.jpg'` in
`content.ts`. The About panel is already wired to show it — grayscale with a
violet tint to match the rest of the site — the moment that field is set.

## Design notes

- Palette, type scale, and easing curves are defined as design tokens in
  `src/index.css` (`@theme` block) — no color/spacing is hardcoded ad hoc.
- Project card artwork is original generative gradient art, keyed off each
  project's accent colors (`src/components/effects/AuroraBackground.tsx`) —
  not stock photography. Swap in a real screenshot later by rendering an
  `<img>` in its place if you'd prefer.
- Reduced motion is respected globally (`usePrefersReducedMotion`, plus a
  blanket CSS override in `index.css`) — the intro, particles, GSAP parallax,
  and custom cursor all disable themselves.
- The custom cursor and magnetic buttons disable themselves on touch/coarse
  pointers automatically.
- `GridOverlay` (`src/components/effects/GridOverlay.tsx`) is the faint
  drifting architectural grid behind the Hero, About, Certificates, Stack and
  final sections — a recurring motif rather than a one-off effect.
- `SpotlightGlow` (`src/components/effects/SpotlightGlow.tsx`) is a soft
  light that follows the pointer across the whole site (desktop/fine-pointer
  only), updated via CSS custom properties so it doesn't cause React
  re-renders.
- A portrait photo was shared in chat for the About section but never landed
  as a file this session (pasted images aren't saved to disk here) — save it
  somewhere and hand over the path to actually get it into the site.
