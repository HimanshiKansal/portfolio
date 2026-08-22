# Himanshi Kansal — Portfolio

A cinematic, editorial personal portfolio. Built as a real production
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

## Visual refinement pass — light editorial palette

The site flipped from a near-black theme to a warm-ivory one, plus a bug fix
and some copy changes:

- **The intro→profile-picker flash is fixed.** The old bug: `Intro` faded
  its own opaque backdrop to transparent as part of its *own* internal exit
  animation, then called `onComplete` ~700ms later. During that fade the
  homepage was visible underneath (nothing else was covering it yet), for a
  brief but real flash before the profile picker mounted. The fix: neither
  `Intro`'s nor `ProfilePicker`'s outer shell animates opacity on entrance —
  they're solid ivory the instant they mount and stay solid until removed.
  Only inner content (text, tiles) animates. `ProfilePicker` still fades out
  gracefully on exit — that's safe because it's revealing the
  already-correct homepage, not covering a gap. Verified by polling
  `getComputedStyle(...).opacity` on both elements every 40ms through a full
  intro→profiles transition — `Intro` stays at `"1"` the entire time it's
  mounted, then goes straight to removed (never a fractional in-between),
  and `ProfilePicker` reads `"1"` from its very first frame.
- **Intro is ~2s now** (was ~5s), and "Now Streaming" → "Welcome In";
  "Continue Exploring" → "More to Explore" — less streaming-platform, more
  personal. `Intro`'s own `ParticleField` was dropped (Hero already has one;
  redundant on a ~2s screen).
- **Palette**: `src/index.css`'s `@theme` tokens flipped from near-black to
  warm ivory (`#f7f6f2` / `#f1efe9`) surfaces with dark-ink (`#18181b`) text,
  a light-gray border, and the same violet/ice accent family retuned for
  contrast on a light ground, plus a new `coral` accent used sparingly
  (final-section tint, profile-picker tile). Token **names** didn't change
  (`void`, `off-white`, `charcoal`, `line`, `mist`...) — only their values —
  to avoid a risky mass rename; see the comment at the top of the `@theme`
  block for what each one means now.
- A few surfaces stay deliberately dark for contrast (`bg-charcoal`) rather
  than going all-light: project cards' browser-chrome frame and the tech
  constellation panel. Text inside those uses the new `paper` token (a
  literal light color) instead of `off-white`, since `off-white` is now dark
  ink and would be invisible on a dark surface — this exact bug existed in
  `AuroraBackground`'s "light" screenshot-mockup tone (`bg-off-white`) and
  the case-study hero's bottom fade (`to-void`) until this pass; both fixed.
- `ParticleField`'s dust was mostly near-white specks tuned for a dark
  background — invisible on ivory. Replaced with mostly dark-ink flecks
  (occasional violet/ice) at lower opacity.
- Hero gained a personal composition: "Hi, I'm Himanshi." kicker, role tags
  (`profile.roleTags`), a "Currently building — TrustBuy AI" status pill
  (`profile.currentlyBuilding`), three tech badges, and a small rotated
  "Portfolio — 2026" annotation. The old dark corner vignette (hardcoded
  near-black) is gone — didn't fit a light hero and the brief asked to
  reduce, not add, heavy effects.
- `SectionPanel`'s header now shows the section's number (`nav[].num` —
  00–05) next to its title, and its backdrop/shadow were softened for a
  light UI (a heavy black shadow reads very differently on ivory than on
  near-black).
- The About panel's photo frame (still empty — see the checklist) is now
  circular with a violet ring, a small rotated "Hello!" annotation and a
  role-label chip, instead of a plain rounded rectangle.
- New `src/lib/color.ts` (`hexToRgba`) — was duplicated in `ProjectCard`,
  now shared with `ProfilePicker`.
- `ProjectCard` cycles a layout every 3 cards (`layoutFor` in
  `ProjectCard.tsx`, driven purely by grid index so it stays consistent
  whichever Work filter is active): **featured** (`lg:col-span-2`, bigger
  visual and title), **split** (mockup and text side-by-side on `lg+` via
  `lg:flex-row`), **standard** (a `lg:mt-10` stagger). Same browser-mockup
  visual language throughout — only the composition varies. All three
  collapse to the same stacked single-column layout below `lg`.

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
- **WorkContent** (`src/components/sections/Work.tsx`) — a "More to
  Explore" row that jumps to another panel, an All / AI + Intelligence /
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
- **Profile picker** (`src/components/profiles`) — an entry screen shown
  once per session (after the intro, or on demand from the small grid icon
  in the nav): each tile is a destination (Projects / Certificates / About /
  Stack / Contact) rather than a person, with its own accent color, glow,
  pointer-tilt and metadata line. Picking one opens that panel.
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
