# Project Tasks
## Current Batch (Active)
*(All tasks completed. Awaiting next batch.)*

## Backlog
*(Empty for now)*

## Completed
- [x] **Task 11: Floating Image Gallery Effect**
  - **Review:** Implemented a mouse-driven parallax effect (similar to Olivier Larose's floating gallery) on the portfolio items. Added global mouse tracking to `PortfolioSection` and refactored the mapping logic into a `WorkCard` component. Each image calculates a unique `depth` multiplier based on its ID (from 1.0 to 2.5), and moves fluidly *opposite* to the mouse cursor using `useTransform`. Tuned the parallax amplitude to a strict `10px` base to maintain a clean layout while still offering a subtle 3D floating sensation.
- [x] **Task 10: Scroll to Animation End & Delay Explosion**
  - **Review:** Added a custom `startX` property to the `SERVICES` array so each word can be manually positioned in the center, creating a perfectly aligned text block before expansion. Changed the animation timing to start at 30% and finish at 90%. Added an anchor link `#about-end` at the bottom of the section to allow header navigation to jump straight to the expanded state.
- [x] **Task 9: Sticky Scroll Animation for Services**
  - **Review:** Re-implemented the section height to `300vh` and completely overhauled the `handleScroll` math. The section now smoothly scrolls into the viewport (with text folded in the center), "sticks" in place when it hits the top, and uses the exact scroll distance during the sticky phase to drive the animation progress.
- [x] **Task 8: Horizontal-Only Capabilities Animation**
  - **Review:** Adjusted Y axis to not be multiplied by progress.
- [x] **Task 7: Sequential Trail Fade Out**
  - **Review:** Added a dynamic `transitionDelay` to the trail images based on their array index. When the mouse stops and `isIdle` becomes true, the images now fade out sequentially (with a staggered 30ms delay between each image) instead of simultaneously, creating a cascading disappearance effect.
- [x] **Task 6: Contacts Fade & Unfold Animation**
  - **Review:** Added an `onClick` handler to the portfolio section background to deselect the active work item. Added `e.stopPropagation()` to the work items to prevent them from triggering the background's close logic when clicked.
- [x] **Task 3: Realign Capabilities Text in Services Section**
  - **Review:** Standardized the `SERVICES` array coordinates for dual-column alignment near the top of the screen. Implemented a dynamic `translateXPct` logic that transitions from -50% (centered) to 0% (left-aligned) or -100% (right-aligned) based on scroll progress. This ensures that long and short words align perfectly against the left and right margins respectively as they explode from the center.
- [x] **Task 2: Snappier Mouse Trail Cleanup**
  - **Review:** Resolved CSS conflicts by decoupling the idle-fade from the float animation. The outer `div` maintains the upward float via keyframes, while the inner `img` handles a 200ms opacity transition triggered by `isIdle` (detected after 80ms). This eliminated the "jump" and "snap" issues, resulting in a smooth, responsive fade-out.
- [x] **Task 1: Fix Header Navigation Links**
  - **Review:** Increased header z-index to `z-[120]` and fixed hover colors to `#93120f`.

## Review
The parallax effect for the portfolio section was explored but ultimately discarded to maintain the original static aesthetic. The background-click deselect functionality was retained as requested.
