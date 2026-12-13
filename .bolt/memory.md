# Project memory

## Product intent & audience

- Single-page developer portfolio for Sree Keerthi Gattu — backend & distributed systems engineer, 2026 NIT Rourkela EE graduate — targeting recruiters and SDE-1/new-grad hiring pipelines.
- All site content (about, experience, projects, achievements, skills, contact) is final and provided by the user; no invented testimonials, metrics, or placeholder sections.
- Dark mode only; no theme toggle.

## Brand personality & voice

- Factual, low-fluff, engineering-led: short bullets, mono-font metadata (dates, section numbers, labels), serif for statements.
- One visual metaphor carries the site: packets flowing through a distributed system graph.
- Anti-AI-slop constraints are explicit and strict (see visual section).

## Visual design & UX direction

- Palette: near-black charcoal (#0A0A0B background), warm off-white text, graphite #3A3F47 nodes, burnt amber #D97A34 as the single accent (links, focus states, one highlighted word per headline, packet particles).
- Typography: Fraunces serif headlines, Inter body, JetBrains Mono for section numbers (01, 02…) and labels.
- Layout: content blocks, left-aligned; thin 1px hairline dividers between sections; no heavy cards or shadows.
- Hero: full-viewport R3F scene — ~52 graphite nodes (instanced icosahedrons/spheres) with thin connecting edges, slow auto-rotation, damped cursor parallax (max ~8°), scroll-driven recede/fade into About. Geometry motif recurs faintly in section backgrounds.
- Performance: lazy-loaded 3D (code-split, appears after first paint), capped pixel ratio, render loop pauses off-screen; 2D canvas fallback on mobile/low-power; static graph + no camera motion under `prefers-reduced-motion` (which also disables smooth scroll).
- Motion: Lenis smooth scroll; sections fade/slide up with ~60–80ms child stagger, easing [0.16, 1, 0.3, 1]; project cards tilt on hover (max 6–8°, spring return); metric numbers count up (1544 / 1813 / 499); nav transparent → solid with hairline border after hero.
- Forbidden tells: no purple/violet/magenta/pink, no emojis, no gradient blobs or glassmorphism, no centered hero with pill CTA, no stock photos/avatars, no badge-style skill icons, no Lorem ipsum.

## Decisions, constraints & rationale

- Stack: Vite + React 18, Tailwind, `@/` alias, lucide-react for icons.
- Pinned React-18-compatible versions of three/fiber + three/drei; R3F scene code-split so text paints before the WebGL bundle loads.
- Shared graph geometry module feeds both the 3D and 2D fallback scenes so the motif stays consistent.
- Section components are separate files under components; App wires Lenis + sections.
- Nav links: About, Experience, Projects, Achievements, Contact (mono, small); "Resume ↓" currently anchors to contact — no resume PDF provided yet.
- Verify with typecheck, lint, and production build; all currently pass.

## Open questions & assumptions

- Resume asset pending: wire the Resume link to a real PDF download when supplied.
- GitHub link points to `github.com/Keerthi` — confirm exact profile handle.
- Project case-study blocks use image/diagram placeholders; real diagrams/screenshots not yet provided.
- Assumed single static deployment; no analytics or form handling required.