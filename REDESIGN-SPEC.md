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
