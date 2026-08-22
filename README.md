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

## How the site is structured

- **Intro** (`src/components/intro`) — the full-black premiere sequence on
  first load. Runs once per browser tab (tracked in `sessionStorage`), is
  skippable, and can be replayed any time via the hero's "Play Intro" button.
  Automatically disabled for visitors with `prefers-reduced-motion` on.
- **Hero** (`src/components/hero`) — name, role, positioning statement, two
  CTAs, ambient particles, and a GSAP scroll-parallax on the background layers.
- **Work** (`src/components/sections/Work.tsx`) — the streaming-style rows:
  a "Continue Exploring" table-of-contents row, then Featured / AI +
  Intelligence / Engineering rows built from the same three real projects,
  recategorized rather than duplicated with fake ones.
- **Case study** (`src/components/caseStudy`) — the full-screen project
  detail view. Sections only render when there's real content for them (see
  the checklist below) rather than showing placeholder copy.
- **Certificates** (`src/components/sections/Certificates.tsx`) — credentials,
  shown as verified cards once added; shows an honest "coming soon" state
  until then rather than inventing any.
- **Profile picker** (`src/components/profiles`) — a Netflix-"who's
  watching"-style screen shown once per session (after the intro, or on
  demand from the small grid icon in the nav): each "profile" is a
  destination (Projects / Certificates / About / Stack / Contact) instead of
  a person, and picking one jumps straight there.
- **About** (`src/components/sections/About.tsx`) — the editorial "Person
  Behind the Code" section.
- **Stack** (`src/components/sections/Stack.tsx`) — the interactive tech
  constellation. Hovering/focusing a node highlights the projects it's
  actually been used in (from `content.ts`), rather than just listing skills.
- **Final CTA** (`src/components/sections/FinalCTA.tsx`) — the closing
  "Let's Build Something" section with the Fin. sign-off.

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

`profile.focus` is filled in too, sourced from `Himanshi_Resume1.pdf`
(education, the IBM internship, and the Labyrinth leadership role) — edit the
`label`/`detail` pairs directly in `content.ts` if you want to change what
shows.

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
