# NEXTDEV / FLIGHT DECK
## Creative and technical blueprint 001

Status: implementation baseline for the redesign branch. This document describes intended product direction; it does not claim that every planned feature is already implemented.

## Product thesis

NextDev is an independent engineering and learning universe: a place to discover real projects, learn useful fundamentals, understand the maker's process, and experiment with ideas. It is not a generic portfolio, SaaS landing page, or AI product template.

Primary promise: **Look closer. Think bigger. Build something real.**

## Creative constitution

- Core metaphor: a cinematic aerospace flight deck leading into four connected worlds.
- Brand character: precise, curious, ambitious, human, experimental.
- Visual balance: technical instrumentation + editorial composition + restrained cinematic storytelling.
- The interface must remain useful before it becomes impressive. Never trap visitors in motion or hide destinations behind an animation.

### Visual tokens

- Graphite: #111318
- Cobalt: #2457DF
- Amber: #D97742
- Muted teal: #80A6A0
- Warm paper: #F5F4EF
- Display typography: expressive oversized editorial sans / serif contrast.
- Interface typography: geometric sans-serif.
- Instrumentation: monospaced labels, coordinates, identifiers and status text.

Use the existing font stack where possible. Do not add a font or icon dependency without a clear benefit.

## The four worlds

1. **The Hangar** — real projects, build status, technical overview, architecture, technologies, lessons and working demos/repositories where available.
2. **The Academy** — genuinely useful free notes, learning paths, interactive lessons and optional future courses. Free material must not become a hollow sales funnel.
3. **The Maker** — the human journey, honest engineering logbook, decisions, failures, lessons and future vision. Never invent credentials or achievements.
4. **The Lab** — lightweight simulations, live code experiments, engineering concepts and problem-solving challenges. Every experiment needs a learning or discovery purpose.

## Homepage story

00. Initialisation — short, skippable N/D identity reveal.
01. Flight Deck — “LOOK CLOSER. THINK BIGGER.” and a clear invitation to explore.
02. Orientation — explain the four worlds and how they connect.
03. Hangar — project exhibition: show it, explain it, let visitors explore it.
04. Academy — free learning entry point and clear learning paths.
05. Maker — human story + engineering logbook + future vision.
06. Lab — interactive experiments with useful feedback.
07. Final Transmission — meaningful next action, community links and a calm return path.

The page may retain its existing content sequence where it already serves the story. The sequence above is the information architecture, not a mandate to duplicate sections.

## Interaction system

- Minimal top navigation for immediate access.
- Fullscreen command menu for the four worlds.
- Contextual scene indicator for orientation and direct scene navigation.
- Natural browser scrolling. No scroll hijacking, forced horizontal scroll, or scroll traps.
- Cinematic transitions for scene entrances; mechanical feedback for controls.
- Sound off by default. No surprise audio.
- All controls work with keyboard and touch. Focus is visible and focus is restored after dialogs close.
- Reduced-motion users receive the same content and navigation without decorative movement.

## Responsive rules

- Desktop: editorial compositions, generous negative space, restrained instrument details.
- Tablet: preserve hierarchy while reducing columns and decorative density.
- Mobile: thumb-friendly controls, readable type, shorter transitions, no horizontal overflow, no critical hover-only content.
- Adapt motion and visual density to device capability; do not fork the content into unrelated mobile and desktop sites.

## Engineering architecture

- Static-first HTML, CSS and vanilla JavaScript for the public site.
- Keep scripts modular and page-scoped. Avoid introducing a framework migration for a visual redesign.
- Selective build tooling only when it improves asset optimisation or maintainability enough to justify its complexity.
- PWA/offline capabilities are a later, evidence-based enhancement, not a requirement for the first redesign milestone.
- Prefer native browser APIs, CSS transforms/opacity/clip-path, IntersectionObserver and requestAnimationFrame with throttling.
- No heavy 3D/WebGL, particle loops, unnecessary animation libraries, blur-heavy effects, or decorative cursor replacements.
- Preserve semantic HTML, metadata, canonical URLs, keyboard navigation and reduced-motion support.

## Performance and quality gates

- Keep the initial experience lightweight; defer non-critical scripts and lazy-load below-the-fold imagery.
- Avoid layout shifts: reserve image dimensions/aspect ratios and avoid late font/layout surprises.
- Animate only transform and opacity where possible. Avoid continuous work when the page is idle.
- Test at narrow mobile widths and desktop widths, including keyboard-only and reduced-motion modes.
- Verify every local link, image, script and stylesheet before merging.
- Browser visual review is required; syntax checks alone are not a visual QA pass.
- Target strong Core Web Vitals on real devices, not a vanity score obtained by removing useful content.

## Security constitution

- Never commit API keys, tokens, credentials, private URLs or service secrets.
- Public browser code may contain only intentionally public configuration.
- Keep privileged operations behind a server-side endpoint with validation, rate limits and abuse controls.
- Do not restore the removed Firebase client files or leaked Google API key as a shortcut.
- Reintroduce NEXUS functionality only after its authentication/data flow is rebuilt and reviewed securely.

## Delivery phases

### Phase 1 — Orientation layer
Implement the accessible command menu, four-world destination map and contextual scene indicator. Preserve native scrolling and all existing destinations.

### Phase 2 — Story and visual composition
Refine the hero, section transitions, four-world introduction, project presentation and final transmission using the existing content and assets.

### Phase 3 — World-specific depth
Improve Hangar case files, Academy learning paths, Maker logbook and Lab experiments without inventing project capabilities.

### Phase 4 — Verification
Run JavaScript/CSS checks, link and asset audits, responsive browser review, keyboard review, reduced-motion review, security scan and performance checks.

### Phase 5 — Release
Only after review and explicit approval: merge the redesign branch and deploy. Until then, keep production untouched.

## Current implementation note

The command menu and contextual scene indicator are the first implementation slice. Their presence does not imply that the full four-world product, every simulation, PWA mode, or secure NEXUS backend is complete.


## Hybrid interaction direction — 2026-12-30

The founder has now approved combining the supplied reference vocabulary into one coherent NextDev experience. Use these techniques selectively and purposefully:

- Scroll zoom and pinning for a small number of cinematic story beats; preserve native vertical scrolling and never trap the visitor.
- Kinetic typography and pointer-reactive variable-font tropism for the hero and section statements.
- CSS 3D rotation and object interaction for project cards and engineering artifacts; do not introduce a heavy WebGL dependency for decorative depth.
- Magnetic controls and pointer-following spotlight details on fine-pointer devices only.
- Clip-path page wipes and lightweight image reveal/morph treatments between internal destinations.
- Horizontal project rails and restrained parallax; touch scrolling must remain natural and keyboard-operable.
- Opt-in Web Audio and functional mini-labs with visible controls and meaningful learning outcomes.
- SVG displacement/liquid distortion only as a restrained enhancement, with a static fallback and reduced-motion handling.

Visual synthesis: technical F1 telemetry and pit-wall instrumentation + aerospace/jet engineering + editorial agency craft + interactive product thinking. Keep the result original; do not imitate third-party brand layouts or assets. Retain the existing graphite/cobalt/warm-paper design language as the foundation, with restrained signal accents. Preserve all existing routes, project descriptions, founder links, AI integration and learning content. Optimize for low-memory devices and mobile browsers.

## Execution authorization — 2026-12-30

The founder has instructed implementation of the hybrid experience in the existing repository and authorized deployment after verification. Continue from the latest main snapshot on a fresh dedicated redesign branch; do not merge or deploy until implementation and available checks are complete. If browser-level visual QA cannot be performed in this environment, state that limitation and do not claim it passed.
