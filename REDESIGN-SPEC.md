# NextDev — Cinematic Engineering Redesign Specification

## Product intent
Create an original, high-end, technical and experimental digital experience for NextDev. It should feel engineered rather than decorated. Inspiration is drawn from Formula 1 racing engineering, Lenovo LOQ high-performance hardware, aerospace systems and restrained white RGB lighting. Do not copy third-party logos, liveries, protected brand layouts or proprietary assets.

## Confirmed creative requirements
- Technical + experimental visual identity.
- Technical typography dominance: 80% technical, 20% experimental.
- Cinematic full-screen engineering hero; original CSS-rendered aerodynamic/turbine visual rather than generic stock imagery.
- Aerospace system initialization preloader with real asset-loading milestones; no fake timed 0–100 progress and no unnecessary wait.
- Continuous scroll-linked morphing journey; animation follows scroll position and reverses naturally when scrolling upward.
- Morphing page transitions.
- Custom hybrid palette: obsidian/black foundation, Persian blue, electric blue, metallic silver, signal white, restrained violet and restrained racing red.
- Thin white luminous side strip synchronized with scroll progress.
- Optional synthetic sound inspired by high-performance laptop cooling and fighter-jet turbine textures; default OFF and only enabled after explicit visitor action.
- Immersive project showcase combining F1 telemetry presentation, project-specific visual environments and scroll-linked transformations.
- Subtle grain, engineering grids, technical labels and instrumentation.
- Existing content and routes must be preserved.

## Implementation decisions (not separately user-confirmed)
- Minimal top navigation with the existing menu on mobile.
- Engineering crosshair cursor on fine-pointer devices; native pointer/touch on mobile.
- CSS-generated engine artwork to avoid external image dependencies and heavy 3D libraries.
- Existing project cards and page sections are restyled rather than replaced.

## Existing functionality to preserve
- NextDev AI chat widget and its existing /api/chat endpoint.
- Founder profile link and founder portrait.
- Existing project content and links, including SPIDEY NOTCH, SPIDEY-MEDIA, ULTRON, NEXUS, SPIDEY RAIN, SPIDEY GAME BAR and SPIDEY PET.
- Courses, Live Classes, NEXUS, ULTRON/NOS, Admin and portfolio links.
- Existing interactive code playground.
- Skip-to-content, keyboard navigation, responsive layout and reduced-motion support.

## Performance and accessibility guardrails
- No large framework or heavyweight 3D dependency.
- Prefer transform/opacity and requestAnimationFrame for scroll work.
- Keep mobile layout and touch interaction first-class.
- Respect reduced-motion preferences.
- Sound must never autoplay.
- Preloader must be skippable and must not trap visitors; failed resources cannot block the page indefinitely.
- Do not claim backend, authentication, security or other features work unless tested.

## Delivery workflow
1. Work on redesign/nextdev-cinematic-v1, not directly on main.
2. Add redesign as a separate CSS/JS layer and preserve existing HTML content and chatbot.
3. Verify links, script loading, responsive behavior, reduced-motion behavior and JavaScript syntax.
4. Review the resulting deployment before proposing merge to main.


## Implementation status — 2026-12-29

### Implemented on `redesign/nextdev-cinematic-v1`
- Added a continuous scene-progress coordinate to every content scene. Each scene's top rule and scene label now respond directly to scroll position and reverse naturally on upward scrolling.
- Connected the hero headline tracking to the same document scroll coordinate.
- Added a visible block-level loader fill so the real resource-progress value is actually rendered.
- Lowered the chat widget beneath the preloader and page-transition layers so it does not appear over the system initialisation screen.
- Kept the chat panel open-state rule (`#ndai-panel.open{display:flex}`) in the existing AI stylesheet.
- Preserved the existing project content, founder link, navigation destinations, playground, and AI chat endpoint.

### Still required before merging to `main`
- Real browser review at desktop, tablet, and narrow mobile widths.
- Confirm scroll route, project rail drag/next controls, navigation menu, page transitions, sound opt-in/off, and preloader skip/failsafe in a live browser.
- Test the chatbot launcher and a real response against the deployed Worker endpoint.
- Check console/network errors and confirm all local image/font assets load.
- Confirm performance on a low-memory device and verify reduced-motion behavior.
- Review the GitHub Pages preview before merging. The redesign branch is intentionally not merged or deployed by this change.


## Courses / learning experience — 2026-12-29

### Corrected implementation on `redesign/nextdev-cinematic-v1`
- Restored the original NextDev Field Notes content from the existing `main` branch instead of replacing it with generic generated learning paths.
- Preserved the four existing tracks and their ten original expandable lessons:
  - Web Development — How websites work
  - Programming Logic — Think like a programmer
  - AI Literacy — Understand AI tools
  - Digital Workflow — Work with digital tools
- Added a fifth, practical DBMS track based on the user's established LibreOffice Base teaching work.
- DBMS lessons cover database/table/field/record basics, data types and primary keys, foreign keys and relationships, queries/forms/reports, and a Sports Academy Management System practice build.
- Added a matching Sports Academy database build challenge to the practice section.
- Kept the original warm-paper editorial layout, typography, navigation and existing expand-to-read lesson interaction.
- Removed the placeholder six-path catalogue, generated sample lesson page, and unused scaffold assets. No paid tiers or promotional funnel.

### Code-level checks completed
- Confirmed five course tracks and fifteen expandable lessons are present.
- Confirmed all four original tracks and their original lesson content remain.
- Confirmed DBMS and Sports Academy content is present.
- Confirmed no references remain to the removed lesson scaffold files.
- Main branch remains untouched; all changes are isolated to `redesign/nextdev-cinematic-v1`.

### Still required before merging to `main`
- Browser review at desktop, tablet and narrow mobile widths.
- Check expandable lessons, navigation, keyboard access, and local assets in a browser.
- Review the GitHub Pages preview before merging.
