# Project Progress Log

**Project:** Shreya Mishra × Kratarth Dubey --- Engagement Invitation\
**Purpose:** Chronological record of project decisions, additions,
removals, changes, tests and approvals.

> This is the living project history. Every coding agent must append a
> dated entry after meaningful work. Do not rewrite history or claim
> work that has not happened.

------------------------------------------------------------------------

## How to maintain this log

For every meaningful work session, add a new entry at the top of the
**Entries** section.

Each entry must include: - Date and time with timezone. - Phase. -
Status. - What was added. - What was changed. - What was removed. -
Decisions made and why. - Files affected. - Dependencies added or
removed. - Tests/builds actually run and their results. - Remaining work
or blockers. - Approval status, where relevant.

Use the local project timezone if known. Record the timezone explicitly
(for this project, India Standard Time / `Asia/Kolkata`, UTC+05:30, is
the initial logging convention). If the exact time is unavailable, do
not fabricate it; write `time not recorded`.

Never delete old entries. Correct mistakes by adding a correction entry
that references the earlier entry.

------------------------------------------------------------------------

## Current snapshot

**Last updated:** 28 December 2026, 21:50 IST (UTC+05:30)\
**Overall status:** Dynamic ribbon-untying intro, zoom-out-inside-card reveal, SVG line-drawing, and scroll-linked scene reveals implemented and build-verified; visual browser QA remains\
**Current phase:** Phase 5 --- Quality assurance\
**Implementation status:** Automatic envelope opening, stationery framing, reduced site chrome, and mobile-oriented layout updates are in place. Production build passes. Target viewport visual and interaction checks remain unverified because no browser automation/browser executable is available in this environment.\
**Next action:** Review the invitation in a browser at the required mobile, tablet and desktop widths and exercise all controls.

### Confirmed project facts

-   Bride: Shreya Mishra.
-   Groom: Kratarth Dubey.
-   Event: Engagement Ceremony.
-   Date: 26 February 2027.
-   Language: English + Hindi.
-   Format: Interactive website.
-   Couple photograph: Not available; no fake couple image is permitted.
-   Venue name, venue address, event time and city: editable
    placeholders.

### Confirmed creative direction

-   Contemporary Indian Luxury.
-   Traditional Indian visual foundation with contemporary editorial
    presentation.
-   Initial palette: Warm Ivory `#F6F0E5`, Sindoor Red `#9C352F`,
    Antique Gold `#C19A58`, Forest Green `#344B3D`, Espresso Brown
    `#302720`.
-   Bespoke envelope, wax seal, `S × K` monogram, Indian ornamental
    artwork and bilingual typography.
-   Avoid generic AI-looking design and meaningless decoration.

### Intended technology direction

-   Next.js App Router.
-   TypeScript.
-   Tailwind CSS.
-   GSAP for complex timelines.
-   Motion for component/UI transitions.
-   Lenis only if justified and compatible.
-   Lucide React.
-   React Hook Form and Zod for RSVP.
-   Howler.js only if a real audio track is supplied.
-   SVG/CSS for custom artwork and surface treatments.
-   Vercel as intended hosting platform.

These are proposed choices, not confirmation that dependencies have
already been installed.

------------------------------------------------------------------------

## Entries

### Entry 029 — Removed door sparkles; added camera zoom-through palace threshold transition

**Date:** 29 December 2026  
**Time:** 14:56 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Gate zoom-through entrance transition  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- Smooth camera zoom-through doorway transition in `src/components/invitation/GateOpeningIntro.tsx`: `.royal-gate` scales smoothly into the open threshold (`scale: 2.25` desktop / `1.95` mobile over `2.0s`) before fading (`1.05s`) as the invitation emerges.

**Changed**
- Restored `src/components/invitation/RoyalGate.tsx` to clean arch + doors + subtle warm `.gate-cinematic-glow` without sparkles.

**Removed**
- `.gate-threshold-light` SVG, `.gate-sparkles-svg`, and `.gate-sparkle` stars from `RoyalGate.tsx`, `GateOpeningIntro.tsx`, and `src/app/globals.css`.

**Decisions**
- Replaced starlight sparkles with a clean architectural camera-zoom through the parted palace doors into the invitation.

**Files added**
- None.

**Files changed**
- `src/components/invitation/RoyalGate.tsx`
- `src/components/invitation/GateOpeningIntro.tsx`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).

**Known issues / blockers**
- Push to GitHub to update live Vercel deployment (`https://the-beginning-of-forever-five.vercel.app`).

**Next**
- Commit and push changes to GitHub (`git add . && git commit -m "Remove door sparkles & add zoom-through threshold transition" && git push`).

**Approval:** Requested by user and implemented.

### Entry 028 — Outer scroll-drawn portrait border, sparkling door-threshold light, and post-loader music playback

**Date:** 29 December 2026  
**Time:** 14:54 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Door pacing, outer portrait mat border, threshold sparkles, and audio timing  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- `.hero-portrait-wrap` outer ivory mat (`padding: 14px`) around `.hero-illustration-frame` (`src/components/invitation/InvitationExperience.tsx`, `src/app/globals.css`) so `.hero-photo-border` (Sindoor Red & Antique Gold double frame + corner arcs) draws cleanly outside the couple illustration rather than over it.
- `.gate-threshold-light` SVG inside `src/components/invitation/RoyalGate.tsx` (warm radial core, antique-gold light rays, and 7 twinkling 4-point starlight sparkles) that blooms behind the parting palace doors (`GateOpeningIntro.tsx`).
- `primeMusic` in `src/components/invitation/InvitationExperience.tsx`: unlocks `<audio>` silently on initial seal/skip interaction (`onUserInteract={primeMusic}`) and starts `/audio/invitation-theme.mp3` only after the gate opening animation completes (`onMusicStart={startMusic}`).

**Changed**
- Slowed 3D palace door opening in `src/components/invitation/GateOpeningIntro.tsx` (`3.1s` `sine.inOut` door rotation, `2.2s` `.site-shell` emergence).
- Updated `ScrollTrigger` target in `src/components/motion/InvitationMotion.ts` to `.hero-portrait-wrap` (`start: "top 95%"`, `end: "bottom 55%"`, `scrub: 1.2`).
- Removed the static `border` and `::after` on `.hero-illustration-frame` in `src/app/globals.css` so only the scroll-drawn outer border frames the portrait.

**Removed**
- Static borders on `.hero-illustration-frame`.

**Decisions**
- Muted-priming `<audio>` inside the user's click/tap gesture ensures iOS Safari and Chrome allow `startMusic()` to play cleanly inside the GSAP `onComplete` callback after the heavy door foley finishes.

**Files added**
- None.

**Files changed**
- `src/components/invitation/RoyalGate.tsx`
- `src/components/invitation/GateOpeningIntro.tsx`
- `src/components/invitation/InvitationExperience.tsx`
- `src/components/motion/InvitationMotion.ts`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).

**Known issues / blockers**
- Push to GitHub to update live Vercel deployment (`https://the-beginning-of-forever-five.vercel.app`).

**Next**
- Commit and push changes to GitHub (`git add . && git commit -m "Outer portrait border, threshold sparkles & post-loader music" && git push`).

**Approval:** Requested by user and implemented.

### Entry 027 — Fading petal-stream seal animation, synced door-opening foley, scroll-drawn portrait border, and mobile closing flower fix

**Date:** 29 December 2026  
**Time:** 14:38 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Audio foley sync, seal petal dissolve, scroll border, and mobile closing fix  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- `public/audio/door-open.mp3`: Copied from `Ancient Heavy Door Opening – Deep Mechanical Sound Effect (Cinematic Foley).mp3`, preloaded in `GateOpeningIntro.tsx` and synced to play right as the palace doors begin rotating open (`"doors-=0.06"`).
- `.seal-petals` (7 staggered SVG petals in `WaxSeal.tsx`) that unfurl in a flying stream across the screen as the wax seal fades out (`GateOpeningIntro.tsx`).
- `.hero-photo-border` SVG double antique-gold frame inside `.hero-illustration-frame` (`InvitationExperience.tsx`), drawn simultaneously with scroll (`ScrollTrigger` `scrub: 1` in `InvitationMotion.ts`).

**Changed**
- Replaced square/red focus outline on `.palace-wax-seal:focus-visible` with a soft antique-gold glow in `src/app/globals.css`.
- Fixed mobile `.closing-ornament` and `.closing-floral` (`<= 640px`): positioned `.closing-floral--left` statically centered above the closing text (hiding `.closing-floral--right` on phones) so bottom flowers never overlap text on any phone width.

**Removed**
- Crack/split wax halves animation from `WaxSeal.tsx` and `GateOpeningIntro.tsx`.

**Decisions**
- Synced `door-open.mp3` at `"doors-=0.06"` so the mechanical door sound aligns with the 2.0s 3D palace door swing, and cleaned up audio on Skip Intro or unmount.

**Files added**
- `public/audio/door-open.mp3`

**Files changed**
- `src/components/artwork/WaxSeal.tsx`
- `src/components/invitation/GateOpeningIntro.tsx`
- `src/components/invitation/InvitationExperience.tsx`
- `src/components/motion/InvitationMotion.ts`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).

**Known issues / blockers**
- Push to GitHub to update live Vercel deployment (`https://the-beginning-of-forever-five.vercel.app`).

**Next**
- Commit and push changes to GitHub (`git add . && git commit -m "Add petal seal dissolve, door foley, scroll border & mobile closing fix" && git push`).

**Approval:** Requested by user and implemented.

### Entry 026 — Bespoke Mughal lotus & jasmine floral artwork with scroll-triggered bloom animation

**Date:** 29 December 2026  
**Time:** 08:48 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Custom floral illustration & dynamic scroll-triggered bloom  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- `public/illustrations/mughal-floral-lotus.jpg`: Bespoke Indian Mughal miniature ink-and-gouache botanical illustration of blooming pink-red lotus flowers, white jasmine buds, sage-forest green leaves, and antique-gold tendrils on warm-ivory paper.
- Scroll-triggered bloom animation in `src/components/motion/InvitationMotion.ts`: `.message-floral` and `.closing-floral` stay hidden (`autoAlpha: 0, scale: 0.84, y: 18`) until the user scrolls to their section (`ScrollTrigger` `start: "top 78%"` / `"top 84%"`), then bloom smoothly (`1.25s`) with a gentle `sine.inOut` sway.

**Changed**
- Replaced simple linework `FloralSprig` in `.message-mark` and `.closing-ornament` (`src/components/invitation/InvitationExperience.tsx`) with the bespoke `mughal-floral-lotus.jpg` rendered via `next/image` with `mix-blend-mode: multiply` in `src/app/globals.css` so it blends seamlessly onto the warm-ivory stationery.

**Removed**
- Simple linework `FloralSprig` in Section 2 (`#invitation`) and `.closing-section`.

**Decisions**
- Generated custom licensed artwork in the exact project palette instead of third-party stock graphics, and gated visibility strictly on GSAP `ScrollTrigger` entry so florals appear dynamically only when scrolled into view.

**Files added**
- `public/illustrations/mughal-floral-lotus.jpg`

**Files changed**
- `src/components/invitation/InvitationExperience.tsx`
- `src/components/motion/InvitationMotion.ts`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).

**Known issues / blockers**
- Push to GitHub to update live Vercel deployment (`https://the-beginning-of-forever-five.vercel.app`).

**Next**
- Commit and push changes to GitHub (`git add . && git commit -m "Add Mughal lotus floral artwork with scroll bloom" && git push`).

**Approval:** Requested by user and implemented.

### Entry 025 — Outline heart wax seal, cinematic threshold glow, inline names, clean ceremony label, and Section 2 arch outline

**Date:** 29 December 2026  
**Time:** 08:42 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Final visual, typographic, and cinematic entrance polish  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- Delicate antique-gold outline heart SVG (`.wax-seal-heart`) replacing `×` inside `WaxSeal.tsx` (`K ♡ S`).
- `.gate-cinematic-glow` warm radial threshold light inside `RoyalGate.tsx` that blooms as the palace doors swing open (`±106deg` desktop, `±95deg` mobile) while the camera glides through (`scale: 1 -> 1.24`).
- Watermarked `OrnamentalArch` (`.invitation-bg-arch`) and `MiniatureCorner` filigree (`.invitation-corner--bl/br`) in Section 2 (`#invitation`), animated via GSAP `strokeDashoffset` line-drawing on scroll.
- `motion.a` hover/tap feedback on `.hero-action-link`.

**Changed**
- Placed `Kratarth & Shreya` on a balanced single horizontal line (`flex-wrap: nowrap`, `clamp(32px, 3.2vw, 44px)` desktop / `clamp(27px, 7.2vw, 35px)` mobile) to eliminate empty space on desktop and mobile.
- Removed `.event-kind-rule` trailing dash line from `THE ENGAGEMENT CEREMONY`.

**Removed**
- `×` character in `WaxSeal.tsx` (replaced by outline heart SVG).
- `.event-kind-rule` dash line after `THE ENGAGEMENT CEREMONY`.

**Decisions**
- Kept Section 2's background arch subtle (`opacity: 0.16` desktop / `0.14` mobile) so it enriches the space without reducing bilingual text contrast.

**Files added**
- None.

**Files changed**
- `src/components/artwork/WaxSeal.tsx`
- `src/components/invitation/RoyalGate.tsx`
- `src/components/invitation/GateOpeningIntro.tsx`
- `src/components/invitation/InvitationExperience.tsx`
- `src/components/motion/InvitationMotion.ts`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).

**Known issues / blockers**
- Push to GitHub to update live Vercel deployment (`https://the-beginning-of-forever-five.vercel.app`).

**Next**
- Commit and push changes to GitHub (`git add . && git commit -m "Polish seal heart, cinematic gate, inline names & section 2 outlines" && git push`).

**Approval:** Requested by user and implemented.

### Entry 024 — Time updated to 12 PM onwards, mobile arch anchor fix, and unhurried animation pacing

**Date:** 29 December 2026  
**Time:** 08:25 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Event time update, mobile arch anchor fix, and animation pacing  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- Gentle breathing glow animation on `PalaceDiyaLamp` flame aura in `setupGateParallax` (`src/components/motion/InvitationMotion.ts`).

**Changed**
- Updated ceremony time to `12 PM onwards` (`T12:00:00` in `src/config/event.ts`, `12:00–16:00` IST in `src/lib/calendar.ts`, and `Ceremony & celebration` label in `src/components/invitation/InvitationExperience.tsx`).
- Fixed mobile `.hero-art` from `position: static` to `position: relative` in `src/app/globals.css` so `.hero-arch-frame` anchors directly around the couple portrait instead of bleeding upward behind `TIME` / `VENUE` / `SAVE THE DATE`.
- Slowed and refined entrance/fade pacing across `GateOpeningIntro.tsx` (1.95s 3D palace door swing, 1.65s invitation reveal, 1.1s gate fade-out) and `playHeroReveal` in `InvitationMotion.ts` (1.05s hero text stagger, 1.55s illustration curtain reveal, 2.0s image settle, 1.6s arch stroke-draw).

**Removed**
- `position: static` on mobile `.hero-art`.

**Decisions**
- Paced the gate opening and hero reveal unhurriedly so guests can appreciate the wax seal crack, 3D haveli door rotation, and silk-curtain illustration reveal.

**Files added**
- None.

**Files changed**
- `src/config/event.ts`
- `src/lib/calendar.ts`
- `src/components/invitation/InvitationExperience.tsx`
- `src/components/invitation/GateOpeningIntro.tsx`
- `src/components/motion/InvitationMotion.ts`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).

**Known issues / blockers**
- Push to GitHub to update live Vercel deployment (`https://the-beginning-of-forever-five.vercel.app`).

**Next**
- Commit and push changes to GitHub (`git add . && git commit -m "Update time to 12 PM, fix mobile arch & pace animations" && git push`).

**Approval:** Requested by user and implemented.

### Entry 023 — Unified centered mobile text alignment across Hero, Invitation Message, and Event Details

**Date:** 29 December 2026  
**Time:** 00:53 IST (UTC+05:30)  
**Phase:** Phase 5 — Mobile typographic alignment polish  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- Unified central editorial axis (`text-align: center`, centered flex containers) across all mobile sections (`<= 640px`) in `src/app/globals.css`.

**Changed**
- Hero mobile (`<= 640px`): centered `.hero-copy`, `.hero-names` (`padding-left: 0` on `.hero-name-pair`), `.event-kind`, `.hero-meta-strip`, and `.hero-actions` directly above the centered couple portrait.
- Invitation Message mobile (`<= 640px`): centered `.message-mark` (`margin-left: 0` on second line, centered `.floral-sprig` beneath), `.message-copy`, `.divider`, and stacked `.message-signoff` (`With love` / `Kratarth & Shreya`).
- Event Details mobile (`<= 640px`): centered `.details-heading`, `.event-fact`, `.event-address`, and `.detail-note` to flow seamlessly with the centered `26 February 2027` arch and `.closing-section`.

**Removed**
- Asymmetric left/staggered mobile text offsets that clashed with centered illustrations and arches on narrow phone screens.

**Decisions**
- Kept the desktop editorial two-column left-aligned composition intact while unifying mobile (`<= 640px`) along a single symmetrical center axis.

**Files added**
- None.

**Files changed**
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).

**Known issues / blockers**
- Push to GitHub to update live Vercel deployment (`https://the-beginning-of-forever-five.vercel.app`).

**Next**
- Commit and push changes to GitHub (`git add . && git commit -m "Align mobile typography" && git push`).

**Approval:** Requested by user and implemented.

### Entry 022 — Mobile typography positioning & arch/lantern framing fixes

**Date:** 29 December 2026  
**Time:** 00:48 IST (UTC+05:30)  
**Phase:** Phase 5 — Mobile typographic positioning & visual QA polish  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- `overflow: hidden` on `.hero-art` and explicit height `calc(100% - 34px)` (`calc(100% - 28px)` on mobile) on `.hero-arch-frame` in `src/app/globals.css` so the arch frames only the couple illustration instead of extending upward behind hero text.

**Changed**
- Hero mobile spacing (`<= 640px`): increased top padding (`62px 22px 44px`) so `॥ श्री गणेशाय नमः ॥` clears top garlands/corner filigree; tightened `The Beginning / of Forever`, `Kratarth / & Shreya`, and `THE ENGAGEMENT CEREMONY` vertical rhythm.
- Invitation Message mobile typography: tightened `.message-mark` (`38px`, `line-height: 0.94`, `span:nth-child(2) { margin-left: 18px }`), tucked `.floral-sprig` (`44px`), balanced bilingual copy (`.invitation-en { 21px; line-height: 1.48 }`, `.invitation-hi { 16px; line-height: 1.88 }`), and aligned `.message-signoff` (`justify-content: space-between`).
- Event Details mobile framing: positioned `.details-lantern` relative to `.details-engraving` (`left: -14px; right: -14px; top: 18px`), tightened `.details-heading h2` (`line-height: 1.02`), and centered `FRIDAY / 26 / February / 2027` inside the arch (`inset: 26% 0 12%`).

**Removed**
- Unbounded `height: auto` on `.hero-arch-frame` that caused the arch to bleed behind hero typography.

**Decisions**
- Contained `.hero-arch-frame` inside `.hero-art` on both desktop and mobile so the arch never collides with `THE ENGAGEMENT CEREMONY`, date, or venue text.

**Files added**
- None.

**Files changed**
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).

**Known issues / blockers**
- Push to GitHub to update live Vercel deployment (`https://the-beginning-of-forever-five.vercel.app`).

**Next**
- Commit and push changes to GitHub (`git add . && git commit -m "Fix mobile typography & arch positioning" && git push`).

**Approval:** Requested by user and implemented.

### Entry 021 — Mobile-first layout fixes across gate/hero/details and removal of MusicToggle button

**Date:** 29 December 2026  
**Time:** 00:37 IST (UTC+05:30)  
**Phase:** Phase 5 — Mobile responsiveness polish & UI cleanup  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- `overflow-x: clip` on `html` and `body` in `src/app/globals.css` to prevent any mobile horizontal scroll.

**Changed**
- Fixed mobile CSS overrides in `src/app/globals.css` (`<= 640px` and `<= 380px`):
  - Removed duplicate `.hero-date { font-size: 9px; }` override and `@media (max-width: 380px)` `.hero-names { font-size: 18px; }` override that were shrinking mobile typography.
  - Hid overlapping `.hero-corner` on phones (keeping `.shell-corner`), tucked `.hero-garlands` (`inset: 6px 14px auto; width: 19px`), and aligned `.hero-sprig` inside `.hero-art` bounds.
  - Stacked `.details-actions` full-width (`min-height: 44px`) on mobile for comfortable touch targets.
  - Tightened mobile `.gate-stage` (`gap: 6px`, `.gate-diya-lamp { width: 28px }`, `.royal-gate { width: min(68vw, 260px); min-width: 0 }`, `.gate-prompt { font-size: 14px; white-space: nowrap }`).
- Kept background audio (`startMusic` on gate interaction) in `src/components/invitation/InvitationExperience.tsx` without rendering a floating button.

**Removed**
- `src/components/ui/MusicToggle.tsx` and `.music-toggle*` CSS rules.

**Decisions**
- Retained automatic background audio triggered by the guest's gate interaction while removing the floating `Music on / off` button per user request.

**Files added**
- None.

**Files changed**
- `src/components/invitation/InvitationExperience.tsx`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Files removed**
- `src/components/ui/MusicToggle.tsx`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).

**Known issues / blockers**
- Push to GitHub to trigger Vercel redeployment on `the-beginning-of-forever-five.vercel.app`.

**Next**
- Commit and push changes to GitHub (`git add . && git commit -m "Fix mobile layout & remove music toggle" && git push`) so Vercel deploys the mobile-polished build.

**Approval:** Requested by user and implemented.

### Entry 020 — Standing Palace Diya side lamps, pointer parallax, and poetic gate prompt

**Date:** 29 December 2026  
**Time:** 00:21 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Gate stage artwork, depth parallax, and copy polish  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- `PalaceDiyaLamp` custom SVG in `src/components/artwork/Monogram.tsx`: fluted antique-brass standing pedestal lamp with *kalash* nodes, sindoor accent bead, lotus base, scalloped *diya* bowl, and warm glowing flame aura.
- `setupGateParallax` in `src/components/motion/InvitationMotion.ts`: smooth `gsap.quickTo` desktop pointer parallax across standing side lamps (`±20px`), jasmine garlands (`±12px`), and central `.royal-gate` (`∓8px`).

**Changed**
- Replaced `.gate-stage-flank` lanterns/sprigs in `src/components/invitation/GateOpeningIntro.tsx` with standing `PalaceDiyaLamp` side lamps on both desktop and mobile (`32px` on `<= 640px`, `clamp(54px, 5.2vw, 72px)` on desktop).
- Replaced `"Unseal to enter the celebration"` with `"Open the doors to our celebration"` (removing the word "seal").

**Removed**
- Thin linework `BrassLantern` + `FloralSprig` flank inside `.gate-stage` (replaced by `PalaceDiyaLamp`).

**Decisions**
- Sized mobile `.royal-gate` (`min(68vw, 260px)`) and `.gate-diya-lamp` (`32px`) so both glowing side lamps fit comfortably inside `360px` phone viewports without horizontal overflow.

**Files added**
- None.

**Files changed**
- `src/components/artwork/Monogram.tsx`
- `src/components/motion/InvitationMotion.ts`
- `src/components/invitation/GateOpeningIntro.tsx`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).

**Known issues / blockers**
- Visual browser QA across `360px`–`430px`, tablet, and desktop pending user review.

**Next**
- Refresh `localhost:3000` in browser and test the gate parallax, side lamps, and mobile layout.

**Approval:** Requested by user and implemented.

### Entry 019 — Refined gate surroundings, removed gate names, poetic prompt, and mobile check

**Date:** 29 December 2026  
**Time:** 00:17 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Palace gate stage enrichment & mobile compatibility  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- `.gate-stage` surrounding elements in `src/components/invitation/GateOpeningIntro.tsx`: hanging `JasmineGarland` strands at top corners (`.gate-stage-garlands`) and flanking `BrassLantern` + `FloralSprig` arrangements (`.gate-stage-flank--left`, `.gate-stage-flank--right`) that fade smoothly with the seal release.

**Changed**
- Replaced `"TAP THE SEAL TO ENTER"` with `"Unseal to enter the celebration"` in `Cormorant Garamond` italic flanked by antique-gold hairlines (`.gate-prompt`).
- Scaled `.royal-gate` (`min(84vw, 350px)`, `min-width: 248px`), `.gate-stage-garlands`, `.palace-wax-seal` (`76px`), and hid `.gate-stage-flank` on mobile (`<= 640px`) in `src/app/globals.css` so phones (`360px`–`430px`) have zero horizontal overflow.

**Removed**
- `Kratarth & Shreya` couple name line (`.gate-couple`) below the palace gate.

**Decisions**
- Hid side lanterns/sprigs on small phones (`<= 640px`) while keeping top jasmine garlands and double corner filigree so mobile screens stay centered and uncluttered.

**Files added**
- None.

**Files changed**
- `src/components/invitation/GateOpeningIntro.tsx`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).

**Known issues / blockers**
- Final visual check across `360px`–`430px`, tablet, and desktop pending in browser.

**Next**
- Refresh `localhost:3000` in browser and verify both desktop and phone responsive views.

**Approval:** Requested by user and implemented.

### Entry 018 — Replaced audio track, refined ceremony/date lockup, and added subtle section motion

**Date:** 29 December 2026  
**Time:** 00:12 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Audio replacement, hero ceremony/date polish, and scroll-linked motion  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- Replaced `public/audio/invitation-theme.mp3` with user-supplied `c:\Users\AK\Downloads\snapgram.io_7za1bahdc9v7.mp3.mpeg`.
- Minimal dynamic animations in `src/components/motion/InvitationMotion.ts`: gentle `sine.inOut` sway on `.details-lantern` and subtle `scrub: 1` vertical parallax (`±10–12px`) on `.details-engraving` and `.closing-ornament`.

**Changed**
- Redesigned `.event-kind` + `.hero-date` lockup in `src/components/invitation/InvitationExperience.tsx` and `src/app/globals.css`: flush-left `THE ENGAGEMENT CEREMONY` with a single trailing antique-gold hairline rule, paired with `Cormorant Garamond` italic `Friday, 26 February 2027` directly beneath for clean editorial contrast.
- Updated `playHeroReveal` to animate `.event-kind-rule` from `left center`.

**Removed**
- Repetitive left/right dashes and diamond characters around `.event-kind` and `.hero-date`.

**Decisions**
- Paired uppercase sans ceremony label with italic serif date to eliminate double-dash visual clutter and keep all hero typography aligned along the left axis.

**Files added**
- None (overwrote `public/audio/invitation-theme.mp3`).

**Files changed**
- `public/audio/invitation-theme.mp3`
- `src/components/invitation/InvitationExperience.tsx`
- `src/components/motion/InvitationMotion.ts`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).

**Known issues / blockers**
- Live browser check (`npm run dev`) pending user review.

**Next**
- Inspect the running app in browser across mobile and desktop widths.

**Approval:** Requested by user and implemented.

### Entry 017 — First-name editorial signature, border corner filigree, gate-first load, and music-on-enter

**Date:** 29 December 2026  
**Time:** 00:04 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Typography polish, stationery border enrichment, intro gate & audio sync  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- `MiniatureCorner` filigree at all four corners of `.site-shell` (`.shell-corner--*`) and `.intro-overlay` (`.intro-frame-corner--*`), plus subtle antique-gold dotted mat pattern on `body` and `.intro-overlay` to eliminate dead negative border space.
- Staggered editorial couple signature (`Kratarth` / indented italic antique-gold `& Shreya`) in `Cormorant Garamond` (`500`, `clamp(34px, 3.6vw, 48px)`, `-0.018em` tracking).

**Changed**
- Removed `Dubey` and `Mishra` surnames across `src/config/event.ts`, `src/app/layout.tsx`, and `src/components/invitation/InvitationExperience.tsx`.
- Updated `src/components/invitation/GateOpeningIntro.tsx` to render `"CLOSED"` immediately on initial load (no `ready` delay and no `sessionStorage` auto-skip) so the palace gate always loads first and opens only on user interaction.
- Lifted background audio management into `InvitationExperience.tsx` and wired `onUserInteract={startMusic}` into `GateOpeningIntro.tsx` so music begins playing smoothly as soon as the guest interacts with the seal or Skip Intro, synced with `MusicToggle`.

**Removed**
- `Dubey` and `Mishra` surnames from `src/` display/metadata.
- `sessionStorage` auto-skip and `ready` hydration delay in `GateOpeningIntro.tsx`.

**Decisions**
- Starting audio inside the gate click/tap handler satisfies browser autoplay policies naturally while keeping `MusicToggle` immediately accessible to pause or resume.

**Files added**
- None.

**Files changed**
- `src/config/event.ts`
- `src/app/layout.tsx`
- `src/components/ui/MusicToggle.tsx`
- `src/components/invitation/GateOpeningIntro.tsx`
- `src/components/invitation/InvitationExperience.tsx`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`); `Select-String -Pattern "Dubey|Mishra"` returned zero matches in `src/`.

**Known issues / blockers**
- Live browser check (`npm run dev`) pending user review.

**Next**
- Inspect the running app in browser across mobile and desktop widths to verify the gate-first load, automatic music start on interaction, border filigree, and staggered `Kratarth` / `& Shreya` signature.

**Approval:** Requested by user and implemented.

### Entry 016 — Editorial couple-name typography, Hotel/7 PM venue update, and background music toggle

**Date:** 28 December 2026  
**Time:** 23:55 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Typographic art direction, confirmed event details, and audio control  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- `public/audio/invitation-theme.mp3` (copied from user-supplied `ReelAudio-54263.mp3.mpeg`).
- `src/components/ui/MusicToggle.tsx`: Accessible floating bottom-left music toggle (`Music off` / `Music on`, `aria-pressed`, never autoplays).

**Changed**
- Refined hero couple-name lockup in `src/components/invitation/InvitationExperience.tsx` and `src/app/globals.css`: natural title case `Kratarth Dubey` / italic antique-gold `&` / `Shreya Mishra` in `Cormorant Garamond` (`400`, `-0.01em` tracking, `#302720`).
- Refined `THE ENGAGEMENT CEREMONY` designation with 18px antique-gold hairlines, custom 5px SVG diamond ornaments, `DM Sans` (`10.5px`, `500`, `0.16em` tracking, `#9C352F`), and subordinate `FRIDAY · 26 FEBRUARY 2027` date line.
- Updated `src/config/event.ts`, `src/app/layout.tsx`, and `src/lib/calendar.ts`: venue set to `Bikaner Express Hotel`, `Bikaner Express Hotel, Awas Vikas Colony, Mainpuri`, time set to `7 PM onwards`, and `.ics` export updated to `19:00–23:00` IST (`Asia/Kolkata`).

**Removed**
- Uppercase/wide-tracked `.hero-name` styling and horizontal rules flanking the ampersand.

**Decisions**
- Kept `MusicToggle` paused by default (`playing = false`) to strictly honor the no-autoplay rule.

**Files added**
- `public/audio/invitation-theme.mp3`
- `src/components/ui/MusicToggle.tsx`

**Files changed**
- `src/config/event.ts`
- `src/lib/calendar.ts`
- `src/app/layout.tsx`
- `src/components/invitation/InvitationExperience.tsx`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).

**Known issues / blockers**
- Live browser check (`npm run dev`) pending user review.

**Next**
- Inspect the running app in browser across mobile and desktop widths, and test the `MusicToggle` playback.

**Approval:** Requested by user and implemented.

### Entry 015 — Stacked couple name lockup and printed "The Engagement Ceremony" stationery label

**Date:** 28 December 2026  
**Time:** 23:41 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Hero typography polish & event designation refinement  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- Stacked editorial name lockup (`.hero-names`, `.hero-name`, `.hero-ampersand`) in `Cormorant Garamond` with Espresso (`#302720`) uppercase names and Antique Gold (`#C19A58`) italic `&` flanked by hairline gold rules.
- Printed stationery event designation (`.event-kind` + `.event-kind-rule`) displaying `✦ THE ENGAGEMENT CEREMONY —` in Sindoor Red (`#9C352F`) without any box, pill, or background fill.

**Changed**
- Replaced all remaining `Ring Ceremony` strings with `The Engagement Ceremony` / `Engagement Ceremony` in `src/config/event.ts`, `src/app/layout.tsx`, `src/lib/calendar.ts` (`kratarth-shreya-engagement-ceremony.ics`), and `src/components/invitation/InvitationExperience.tsx`.
- Connected `.event-kind` visually to `FRIDAY · 26 FEBRUARY 2027` right below it.

**Removed**
- Rectangular badge fill/borders on `.event-kind`.
- All visible and metadata uses of `Ring Ceremony`.

**Decisions**
- Reused existing `Cormorant Garamond` and `DM Sans` fonts without adding extra font families.

**Files added**
- None.

**Files changed**
- `src/config/event.ts`
- `src/app/layout.tsx`
- `src/lib/calendar.ts`
- `src/components/invitation/InvitationExperience.tsx`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`); `Select-String` confirmed zero `Ring Ceremony` matches in `src/`.

**Known issues / blockers**
- Live browser check (`npm run dev`) pending user review.

**Next**
- Inspect the hero lockup and engagement designation in browser across mobile and desktop widths.

**Approval:** Requested by user and implemented.

### Entry 014 — Kratarth-first name ordering across site and highlighted Ring Ceremony crest

**Date:** 28 December 2026  
**Time:** 23:35 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Copy hierarchy & visual emphasis polish  
**Status:** Implemented; `npx tsc --noEmit` passed.

**Added**
- Engraved sindoor-red and antique-gold crest styling (`✦ RING CEREMONY ✦`) on `.event-kind` in `src/components/invitation/InvitationExperience.tsx` and `src/app/globals.css`.

**Changed**
- Ordered couple names as **Kratarth Dubey × Shreya Mishra** / **Kratarth & Shreya** / **K × S** across `WaxSeal.tsx`, `Monogram.tsx`, `GateOpeningIntro.tsx`, `InvitationExperience.tsx`, and `src/lib/calendar.ts` (`kratarth-shreya-ring-ceremony.ics`).
- Adjusted `.hero-names` scale and `white-space: nowrap` on individual name spans so `Kratarth Dubey × Shreya Mishra` sits cleanly without awkward wrapping.

**Removed**
- Muted grey plain-text styling on `.event-kind`.

**Decisions**
- Highlighted `Ring Ceremony` with top/bottom antique-gold rules and subtle sindoor-red tint so guests immediately identify the occasion on first view.

**Files added**
- None.

**Files changed**
- `src/components/artwork/WaxSeal.tsx`
- `src/components/artwork/Monogram.tsx`
- `src/components/invitation/GateOpeningIntro.tsx`
- `src/components/invitation/InvitationExperience.tsx`
- `src/lib/calendar.ts`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).

**Known issues / blockers**
- Live browser check (`npm run dev`) pending user review.

**Next**
- Inspect the running app in browser across mobile, tablet, and desktop widths.

**Approval:** Requested by user and implemented.

### Entry 013 — Remove RSVP section & references; upgrade Royal Gate Indian heritage artwork

**Date:** 28 December 2026  
**Time:** 23:30 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Scope cleanup & Royal Gate visual craftsmanship upgrade  
**Status:** Implemented; `npx tsc --noEmit` passed (`npm run build` pending user terminal run).

**Added**
- Multi-layered haveli sandstone/antique-gold arch surround in `src/components/artwork/GateOrnament.tsx`: fluted side pillars with capitals & plinths, 9-cusp scalloped Mughal *torana* arch with drop buds, tiered *kalash* finial, engraved floral spandrel vines with 8-petal rosettes, and restrained climbing botanical vines.
- 3-tier carved heritage woodwork in `src/components/artwork/GatePanel.tsx`: warm wood-tone & recessed-panel linear gradients, raised bevel highlights, upper *jharokha* octagonal/star *jaali* screen, central 12-petal lotus rosette cartouche with corner arabesques, lower *ala* niche with sculpted *guldasta* floral vase relief, 3-strap ornate brass hinges, brass stud rails, and lotus-backplate brass *kunda* ring knockers.
- Hand-stamped organic irregular wax silhouette, radial burgundy wax depth gradient, concentric gold beaded rings, and embossed `S × K` monogram in `src/components/artwork/WaxSeal.tsx`.

**Changed**
- Replaced hero `RSVP now` CTA with `Save the date` calendar button and `Open location` link in `src/components/invitation/InvitationExperience.tsx`.
- Refined `.gate-panel` inner depth shadow, `.palace-wax-seal` hover elevation/glow, and `.gate-couple` / `.gate-prompt` typography spacing in `src/app/globals.css`.

**Removed**
- Entire RSVP section (`#rsvp`), React Hook Form / Zod hooks, and RSVP/form CSS rules from `src/components/invitation/InvitationExperience.tsx` and `src/app/globals.css`.
- `#rsvp` ScrollTrigger block from `src/components/motion/InvitationMotion.ts`.
- `src/lib/validation.ts` (no longer referenced).

**Decisions**
- Preserved the exact Royal Gate composition, `GateOpeningIntro` 3D hinge animation, `Skip intro`, `sessionStorage` repeat-visit behavior, and reduced-motion bypass.

**Files added**
- None.

**Files changed**
- `src/components/artwork/GateOrnament.tsx`
- `src/components/artwork/GatePanel.tsx`
- `src/components/artwork/WaxSeal.tsx`
- `src/components/invitation/InvitationExperience.tsx`
- `src/components/motion/InvitationMotion.ts`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Files removed**
- `src/lib/validation.ts`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).
- `npm run build`: Not run post-clear because unsandboxed `npm run build` (needed for Google Fonts fetch after `.next` clear) was declined by user permission check; user can run `npm run dev` or `npm run build` in their terminal.

**Known issues / blockers**
- Production `npm run build` and live browser QA across `360px`–`430px`, tablet, and desktop remain for user verification.

**Next**
- Run `npm run dev` in terminal and inspect the upgraded Royal Palace Gate artwork, wax seal interaction, and RSVP-free invitation flow.

**Approval:** Requested by user and implemented.

### Entry 013 — Remove RSVP section & references; upgrade Royal Gate Indian heritage artwork

**Date:** 28 December 2026  
**Time:** 23:30 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Scope cleanup & Royal Gate visual craftsmanship upgrade  
**Status:** Implemented; `npx tsc --noEmit` passed (`npm run build` pending user terminal run).

**Added**
- Multi-layered haveli sandstone/antique-gold arch surround in `src/components/artwork/GateOrnament.tsx`: fluted side pillars with capitals & plinths, 9-cusp scalloped Mughal *torana* arch with drop buds, tiered *kalash* finial, engraved floral spandrel vines with 8-petal rosettes, and restrained climbing botanical vines.
- 3-tier carved heritage woodwork in `src/components/artwork/GatePanel.tsx`: warm wood-tone & recessed-panel linear gradients, raised bevel highlights, upper *jharokha* octagonal/star *jaali* screen, central 12-petal lotus rosette cartouche with corner arabesques, lower *ala* niche with sculpted *guldasta* floral vase relief, 3-strap ornate brass hinges, brass stud rails, and lotus-backplate brass *kunda* ring knockers.
- Hand-stamped organic irregular wax silhouette, radial burgundy wax depth gradient, concentric gold beaded rings, and embossed `S × K` monogram in `src/components/artwork/WaxSeal.tsx`.

**Changed**
- Replaced hero `RSVP now` CTA with `Save the date` calendar button and `Open location` link in `src/components/invitation/InvitationExperience.tsx`.
- Refined `.gate-panel` inner depth shadow, `.palace-wax-seal` hover elevation/glow, and `.gate-couple` / `.gate-prompt` typography spacing in `src/app/globals.css`.

**Removed**
- Entire RSVP section (`#rsvp`), React Hook Form / Zod hooks, and RSVP/form CSS rules from `src/components/invitation/InvitationExperience.tsx` and `src/app/globals.css`.
- `#rsvp` ScrollTrigger block from `src/components/motion/InvitationMotion.ts`.
- `src/lib/validation.ts` (no longer referenced).

**Decisions**
- Preserved the exact Royal Gate composition, `GateOpeningIntro` 3D hinge animation, `Skip intro`, `sessionStorage` repeat-visit behavior, and reduced-motion bypass.

**Files added**
- None.

**Files changed**
- `src/components/artwork/GateOrnament.tsx`
- `src/components/artwork/GatePanel.tsx`
- `src/components/artwork/WaxSeal.tsx`
- `src/components/invitation/InvitationExperience.tsx`
- `src/components/motion/InvitationMotion.ts`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Files removed**
- `src/lib/validation.ts`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` -> Passed (exit code `0`).
- `npm run build`: Not run post-clear because unsandboxed `npm run build` (needed for Google Fonts fetch after `.next` clear) was declined by user permission check; user can run `npm run dev` or `npm run build` in their terminal.

**Known issues / blockers**
- Production `npm run build` and live browser QA across `360px`–`430px`, tablet, and desktop remain for user verification.

**Next**
- Run `npm run dev` in terminal and inspect the upgraded Royal Palace Gate artwork, wax seal interaction, and RSVP-free invitation flow.

**Approval:** Requested by user and implemented.

### Entry 012 — Royal Palace Gate opening intro replacing envelope loader

**Date:** 28 December 2026  
**Time:** 23:16 IST (UTC+05:30)  
 
**Phase:** Phase 4 & Phase 5 — Royal Palace Gate intro implementation and build verification  
**Status:** Implemented; TypeScript check and production build passed.

**Added**
- `src/components/artwork/GateOrnament.tsx`: Custom SVG Indian palace arch surround (`GateArchSurround`) with scalloped Mughal cusped torana, apex kalash finial, corner floral spandrels, and threshold plinth.
- `src/components/artwork/GatePanel.tsx`: Symmetrical carved palace door panels (`left` and `right`) with upper jaali diamond lattice, central Mughal floral rosette medallion, recessed dado panel, brass corner studs, and traditional brass *kunda* ring handles.
- `src/components/artwork/WaxSeal.tsx`: Semantic `<button>` `S × K` wax seal with hover elevation, antique-gold highlight, SVG hairline crack path, and two separable wax halves.
- `src/components/invitation/RoyalGate.tsx`: Composes `GateArchSurround`, 3D-hinged `GatePanel` doors, and central `WaxSeal`.
- `src/components/invitation/GateOpeningIntro.tsx`: Controlled state machine (`CLOSED` -> `SEAL_PRESSED` -> `SEAL_RELEASED` -> `OPENING` -> `REVEALING` -> `OPENED`), 6-phase GSAP 3D `rotationY` hinge-opening timeline (`-104deg` / `+104deg` desktop, `-92deg` / `+92deg` mobile), coordinated gradual reveal of `.site-shell`, `sessionStorage` repeat-visit bypass (`sk_gate_opened`), `Skip intro` + `Escape` + Tab focus-trap, `prefers-reduced-motion` immediate bypass, and body scroll lock/restoration.

**Changed**
- Replaced inline envelope intro in `src/components/invitation/InvitationExperience.tsx` with `<GateOpeningIntro shellRef={shellRef} onOpened={handleGateOpened} />`.
- Replaced `.intro-paper`, `.envelope*`, and `.ribbon*` styles in `src/app/globals.css` with `.royal-gate`, `.gate-arch-surround`, `.royal-gate-doors`, `.gate-panel`, `.palace-wax-seal`, `.gate-couple`, and `.gate-prompt`.

**Removed**
- Inline envelope/ribbon intro markup and key handlers from `src/components/invitation/InvitationExperience.tsx`.
- `createIntroTimeline` and `IntroTimelineOptions` from `src/components/motion/InvitationMotion.ts`.
- Old envelope/ribbon CSS rules from `src/app/globals.css`.

**Decisions**
- Kept the main invitation structure, palette, typography, couple illustration, and sections completely unchanged.
- Used `sessionStorage` (`sk_gate_opened`) so same-session refreshes land directly on the invitation without blocking future visits.
- Used `perspective: 1400px` (`1000px` on mobile) and `transform-origin` on outer door hinges for realistic heavy palace door rotation without horizontal overflow.

**Files added**
- `src/components/artwork/GateOrnament.tsx`
- `src/components/artwork/GatePanel.tsx`
- `src/components/artwork/WaxSeal.tsx`
- `src/components/invitation/RoyalGate.tsx`
- `src/components/invitation/GateOpeningIntro.tsx`

**Files changed**
- `src/components/invitation/InvitationExperience.tsx`
- `src/components/motion/InvitationMotion.ts`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit; if ($LASTEXITCODE -eq 0) { npm run build }`
- Result: Passed (exit code `0`); TypeScript check passed and Next.js built 4 static pages cleanly.
- Interactive browser QA across `360px`, `390px`, `430px`, tablet, and desktop remains pending.

**Known issues / blockers**
- Visual and interactive browser QA (wax seal crack/separation, 3D gate rotation, Skip Intro, sessionStorage refresh, reduced motion) remains pending in a live browser.

**Next**
- Restart `npm run dev` (if previously running) and inspect the Royal Palace Gate intro and hero reveal in a browser across mobile, tablet, and desktop widths.

**Approval:** Requested by user and implemented.

### Entry 011 — Traditional Indian SVG ornamental enhancements: jasmine garlands, brass lanterns, cusped Mughal arch, and restrained petal drift

**Date:** 28 December 2026  
**Time:** 23:09 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Artistic ornamentation, GSAP SVG animation, build verification  
**Status:** Implemented; TypeScript check and production build passed.

**Added**
- `JasmineGarland` custom SVG (paired jasmine buds with sindoor-red & gold tassel tips) hanging naturally at the top corners of `.hero`.
- `BrassLantern` custom SVG (Mughal dome, pierced jaali diamond lattice, warm gold inner tint) flanking `.hero-art` and `.details-engraving`.
- `SectionTransitionOrnament` custom SVG (lotus & vine horizontal border) at the top of `.invitation-section` and `.rsvp-section` for refined section transitions.
- `MiniatureCorner` custom SVG corner filigree at `.hero` top-left and top-right.
- Restrained 5-petal SVG drift (`.petal-field` / `.falling-petal`) inside `.hero`, disabled under `prefers-reduced-motion`.

**Changed**
- Enhanced `OrnamentalArch` in `src/components/artwork/Monogram.tsx` with a scalloped Mughal cusped inner arch, apex finial, and pillar base moldings.
- Extended `playHeroReveal` and `setupScrollScenes` in `src/components/motion/InvitationMotion.ts` with SVG `strokeDashoffset` line-drawing for `.hero-corner` and `.section-ornament`, plus gentle pendulum sway (`sine.inOut`) on hanging garlands and lanterns.
- Added responsive ornament sizing/hiding in `src/app/globals.css` so mobile viewports (`360px`–`430px`) remain uncluttered.

**Removed**
- Nothing; existing structure, palette, typography, couple illustration, and interactions were preserved.

**Decisions**
- Kept all new decorative artwork as lightweight custom inline SVGs matching the existing `0.6–1.2` stroke weight and Warm Ivory / Sindoor Red / Antique Gold / Forest Green palette.
- Limited falling petals to 5 sparse, low-opacity SVGs inside `.hero` only so legibility and performance remain uncompromised.

**Files added**
- None.

**Files changed**
- `src/components/artwork/Monogram.tsx`
- `src/components/invitation/InvitationExperience.tsx`
- `src/components/motion/InvitationMotion.ts`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit; if ($LASTEXITCODE -eq 0) { npm run build }`
- Result: Passed (exit code `0`); TypeScript check passed and Next.js built 4 static pages cleanly.

**Known issues / blockers**
- Visual browser QA across `360px`, `390px`, `430px`, tablet, and desktop remains pending.

**Next**
- Restart `npm run dev` if previously running during build, then inspect the live site in a browser across mobile, tablet, and desktop widths.

**Approval:** Requested by user and implemented.

### Entry 010 — Single-page editorial redesign: hero info strip, interactive wax-seal intro, arch parallax, and compact pacing

**Date:** 28 December 2026  
**Time:** 22:55 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Structural redesign, interaction polish, build verification  
**Status:** Implemented; TypeScript check and production build passed.

**Added**
- Hero editorial information strip (`.hero-meta-strip`) displaying `[EVENT TIME]` placeholder and `Bikaner Express Restaurant, Mainpuri`, plus hero actions (`.hero-rsvp-cta` linking to `#rsvp`, `Save date`, and `Location`).
- `OrnamentalArch` and `FloralSprig` framing around the hero couple illustration (`.hero-arch-frame`, `.hero-sprig--left`, `.hero-sprig--right`) with SVG stroke-drawing and desktop-only subtle pointer parallax (`setupHeroParallax` via `gsap.quickTo`).
- Delicate `FloralSprig` corner ornaments around `.intro-paper` and interactive wax-seal button (`.envelope-seal` with `S × K` monogram) on the ivory envelope.

**Changed**
- Replaced 700ms auto-open timer with direct guest interaction on the wax seal (`Tap the wax seal to open`) while retaining `Skip intro` and `Escape` shortcut.
- Tightened vertical padding and spacing across `.invitation-section`, `.details-wrap`, `.rsvp-section`, and `.closing-section` so the experience flows as one cohesive invitation without oversized gaps.
- Ordered hero couple names as `Shreya Mishra × Kratarth Dubey` to match the primary brief.

**Removed**
- 700ms auto-open timer and redundant `.intro-open-button` below the envelope.
- Generic `Discover the invitation` text link (replaced by `RSVP now`, `Save date`, and `Location` in hero).

**Decisions**
- Kept confirmed `Ring Ceremony` and `Bikaner Express Restaurant, Awas Vikas Colony, Mainpuri` values from the user while preserving `[EVENT TIME]` as the editable placeholder.
- Restricted `setupHeroParallax` to desktop fine-pointer devices and applied it only to the outer arch/sprigs so the couple's faces remain steady and crisp.

**Files added**
- None.

**Files changed**
- `src/components/invitation/InvitationExperience.tsx`
- `src/components/motion/InvitationMotion.ts`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit` (passed) and `npm run build` (clean `.next` rebuild with Google Fonts fetch; exited `0`, 4 static pages generated).
- Visual browser QA across `360px`, `390px`, `430px`, tablet, and desktop remains pending.

**Known issues / blockers**
- Event time remains `[EVENT TIME]` until confirmed.
- Visual browser QA remains pending.

**Next**
- Inspect the live app (`npm run dev`) in a browser across mobile, tablet, and desktop widths to verify the wax-seal intro, hero first-viewport hierarchy, and compact pacing.

**Approval:** Requested by user and implemented.

### Entry 009 — Hero/section typography positioning polish and upgraded envelope opening choreography

**Date:** 28 December 2026  
**Time:** 22:31 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Typography polish, motion upgrade, build verification  
**Status:** Implemented; TypeScript check and production build passed.

**Added**
- Gold hairline rule above `.hero-names` and elevated couple-name scale (`clamp(25px, 2.7vw, 36px)`, weight `500`) so Kratarth Dubey × Shreya Mishra anchor the hero.
- SVG stroke-drawing on `FloralSprig` paths in Invitation Message, Event Details, and Closing sections, plus `.hero-date` rule expansion in `playHeroReveal`.

**Changed**
- Fixed `Cormorant Garamond` ascender/descender collision in `.hero h1` (`line-height: 1.06`, `display: block` on `em`, `margin-left: 0`, `clamp(44px, 5.2vw, 76px)`) and `.details-heading h2, .rsvp-intro h2` (`line-height: 1.04`).
- Upgraded `createIntroTimeline` in `src/components/motion/InvitationMotion.ts`: envelope lifts, wax seal presses and lifts away, silk bow & ribbons part outward, 3D flap opens with card tilt-settle (`rotateX: 5 -> 0`), then dives into card while `.site-shell` zooms out to `scale: 1`.

**Removed**
- Tight `0.92` / `0.9` line-heights and indented `em` offset on `.hero h1`.

**Decisions**
- Aligned hero typography along a single editorial left axis with clear separation between title, couple names, and event date/type.

**Files added**
- None.

**Files changed**
- `src/app/globals.css`
- `src/components/motion/InvitationMotion.ts`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit; if ($LASTEXITCODE -eq 0) { npm run build }`
- Result: Passed (exit code `0`); TypeScript check passed and Next.js built 4 static pages cleanly.

**Known issues / blockers**
- Visual browser QA across `360px`, `390px`, `430px`, tablet, and desktop remains pending.

**Next**
- Inspect the live app (`npm run dev`) in a browser to verify hero typography alignment, new envelope intro, and scroll animations.

**Approval:** Requested by user and implemented.

### Entry 008 — Ring Ceremony, Mainpuri venue details, couple illustration reveal, and layout polish

**Date:** 28 December 2026  
**Time:** 22:25 IST (UTC+05:30)  
**Phase:** Phase 3, Phase 4 & Phase 5 — Event details, illustration reveal, layout polish, build verification  
**Status:** Implemented; TypeScript check and production build passed.

**Added**
- Copied user-supplied couple Ring Ceremony illustration to `public/illustrations/ring-ceremony-illustration.jpg` and rendered it in `.hero-art` via `next/image` inside a double-bordered `.hero-illustration-frame`.
- Added curtain/scale reveal animation (`clipPath` + `scale: 1.08 -> 1`) in `playHeroReveal` (`src/components/motion/InvitationMotion.ts`) so the illustration unveils right after the intro zoom-out and hero copy stagger.
- Enabled `Copy address` and `Open location` (Google Maps search link for `Bikaner Express Restaurant, Awas Vikas Colony, Mainpuri`) and added `LOCATION` to `.ics` calendar export.

**Changed**
- Updated `event.type` to `Ring Ceremony` and venue fields (`Bikaner Express Restaurant`, `Bikaner Express Restaurant, Awas Vikas Colony, Mainpuri`, `Mainpuri`) in `src/config/event.ts`, `src/lib/calendar.ts`, `src/app/layout.tsx`, and `src/components/invitation/InvitationExperience.tsx`.
- Kept `event.venue.time` as `[EVENT TIME]` placeholder since time was not supplied.
- Refined hero and details typography scale, line-heights (`0.92` on hero `h1`, `0.9` on section `h2`), grid spacing, and mobile stacking (`<= 640px`) in `src/app/globals.css` so the couple illustration and details engraving never overlap text on `360px`–`430px` viewports.

**Removed**
- Disabled placeholder state on `Copy address` and `Open location` buttons.
- Placeholder `OrnamentalArch` / `FloralSprig` overlay inside `.hero-art` (replaced by the framed couple illustration).

**Decisions**
- Positioned the couple illustration as the hero visual centerpiece with a delayed curtain reveal so it elevates the invitation immediately after opening without competing with the couple's names.

**Files added**
- `public/illustrations/ring-ceremony-illustration.jpg`

**Files changed**
- `src/config/event.ts`
- `src/lib/calendar.ts`
- `src/app/layout.tsx`
- `src/components/motion/InvitationMotion.ts`
- `src/components/invitation/InvitationExperience.tsx`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npx tsc --noEmit; if ($LASTEXITCODE -eq 0) { npm run build }`
- Result: Passed (exit code `0`); TypeScript check passed and Next.js built 4 static pages cleanly.
- Visual browser checks at 360px, 390px, 430px, tablet, and desktop remain pending.

**Known issues / blockers**
- Event time remains `[EVENT TIME]` until confirmed by the user.
- Visual browser QA remains pending.

**Next**
- Review the live site in a browser (`npm run dev`) across mobile, tablet, and desktop widths, and update `event.venue.time` once confirmed.

**Approval:** Requested by user and implemented.

### Entry 007 — Dynamic ribbon-untying intro, zoom-out card reveal, and scroll-linked SVG animations

**Date:** 28 December 2026  
**Time:** 21:50 IST (UTC+05:30)  
**Phase:** Phase 4 & Phase 5 — Motion polish and quality assurance  
**Status:** Implemented; TypeScript check and production build passed.

**Added**
- `src/components/motion/InvitationMotion.ts` encapsulating GSAP `ScrollTrigger` scene reveals, SVG `strokeDashoffset` line-drawing for ornamental arches, floral sprigs, and dividers, and the intro timeline (`createIntroTimeline`, `playHeroReveal`, `setupScrollScenes`).
- Tactile ribbon-untying choreography (bow loops unfurl outward, tails drop, knot loosens, horizontal and vertical ribbons peel away) followed by envelope flap opening, card emergence, and a zoom-out-inside-card reveal (`scale: 1.18 -> 1` on desktop, `1.1 -> 1` on mobile) into the framed stationery.
- Restrained `motion.button` hover/tap micro-interactions in `InvitationExperience.tsx` respecting `useReducedMotion()`.

**Changed**
- Expanded `src/config/motion.ts` with centralized intro delay, zoom-out scale/duration, stagger, and UI transition tokens.
- Updated `src/components/invitation/InvitationExperience.tsx` to use `InvitationMotion.ts` with `gsap.context()` cleanup, explicit `skipIntro` timeline kill/reset, and `shellRef` for the zoom-out transition.
- Updated `src/app/globals.css` with `preserve-3d` perspective, ribbon sheen, transform origins, and `will-change` hints for intro elements.

**Removed**
- Inline GSAP timeline code inside `InvitationExperience.tsx` (moved to `InvitationMotion.ts`).

**Decisions**
- Reused already-installed `gsap` (`3.15.0`, including `ScrollTrigger`) and `motion` (`12.43.0`) rather than adding redundant animation packages, keeping GSAP in charge of timelines/SVG/scroll reveals and Motion in charge of UI feedback.
- Preserved `prefers-reduced-motion` bypass and immediate `skipIntro` cleanup so no essential content is ever trapped behind animation.

**Files added**
- `src/components/motion/InvitationMotion.ts`

**Files changed**
- `src/config/motion.ts`
- `src/components/invitation/InvitationExperience.tsx`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None (`gsap` `3.15.0` and `motion` `12.43.0` were already installed in `package.json`).

**Tests / build**
- Command: `npx tsc --noEmit; if ($LASTEXITCODE -eq 0) { npm run build }`
- Result: Passed (exit code 0); TypeScript check passed and Next.js compiled, linted, generated 4 static pages, and collected build traces.
- Visual browser checks at 360px, 390px, 430px, tablet, and desktop remain pending in a live browser.

**Known issues / blockers**
- Visual viewport review and live animation feel check in a browser remain pending.

**Next**
- Run `npm run dev` or `npm run start` and inspect the ribbon untie, zoom-out card reveal, and scroll-linked SVG animations in a browser across mobile, tablet, and desktop widths.

**Approval:** Requested by user and implemented.

### Entry 006 — Automatic opening and framed card presentation

**Date:** 28 December 2026  
**Time:** 21:36 IST (UTC+05:30)  
**Phase:** Phase 2 and Phase 4 — Visual foundation and motion  
**Status:** Implemented; production build passed.

**Added**
- Automatic envelope opening shortly after the invitation hydrates.
- Staggered reveal of the main invitation text after the card opens.
- Asset drop folders at `public/illustrations/` and `public/audio/`.
- A double printed border and paper-backed presentation around the complete invitation.

**Changed**
- Removed website navigation, mobile menu, numbered section labels, and scroll progress UI.
- Kept the invitation content as a continuous, narrow framed experience with mobile-specific spacing and typography.
- Preserved Skip Intro, Escape-to-skip, keyboard focus handling, and reduced-motion behavior.
- Kept visible event details and form controls within the card experience.

**Removed**
- Site-style header and section navigation.
- Scroll progress indicator and numbered section markers.

**Decisions**
- The envelope auto-opens after a short 700 ms pause; guests can still skip or open it immediately.
- The invitation content renders without the intro overlay until JavaScript hydrates, so a script failure does not hide essential information.
- No sample illustration, video, or song was fabricated. Music remains absent until a real track is supplied.

**Files added**
- `public/illustrations/.gitkeep`
- `public/audio/.gitkeep`

**Files changed**
- `src/components/invitation/InvitationExperience.tsx`
- `src/app/globals.css`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- Command: `npm run build`
- Result: Passed; Next.js compiled, checked types, generated static pages, and collected build traces.
- A new `npm run start` attempt could not bind port 3000 (`EADDRINUSE`) because an existing process was listening. An HTTP 200 was observed on that port, but it was not treated as a fresh post-change runtime check.
- Visual browser checks remain unavailable because no browser executable or automation package is installed.

**Known issues / blockers**
- The supplied illustration/video and music track have not been added yet.
- Visual viewport review at 360px, 390px, 430px, tablet, and desktop remains pending.

**Next**
- Add the user-supplied illustration/video and song when available, then wire them into the card with mobile-friendly loading and an explicit music toggle.
- Complete visual browser checks when a browser is available.

**Approval:** Changes requested by user and implemented.

### Entry 005 — Dependencies installed and production build verified

**Date:** 28 December 2026  
**Time:** 21:25 IST (UTC+05:30)  
**Phase:** Phase 5 — Quality assurance  
**Status:** Production build and runtime smoke check passed; browser viewport review remains pending.

**Added**
- Generated `package-lock.json` through successful dependency installation.

**Changed**
- Updated the project snapshot from dependency-blocked to build-verified status.

**Removed**
- Nothing.

**Decisions**
- No browser automation dependency was added because no browser executable or Playwright/Puppeteer installation is present. Responsive visual and keyboard interaction review needs a browser environment.

**Files added**
- `package-lock.json`
- `next-env.d.ts` (generated by Next.js)

**Files changed**
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- Installed all declared dependencies at the pinned versions in `package.json`.
- No dependencies removed.

**Tests / build**
- Command: `npm list --depth=0`
- Result: All declared dependencies are installed with no invalid or extraneous entries.
- Command: `npm run build`
- Result: Passed; Next.js compiled, checked types, generated static pages, and collected build traces.
- Command: `npm run start`, then `Invoke-WebRequest -Uri 'http://localhost:3000'`
- Result: Server reached ready state; HTTP 200, HTML content type, and expected title/couple names were present. Server was stopped after the check.
- Browser checks at 360px, 390px, 430px, tablet, and desktop were not run.

**Known issues / blockers**
- Visual viewport review, keyboard interaction exercise, and reduced-motion browser review are still pending.
- Venue, address, time and city remain placeholders by design; map and address-copy actions are disabled.
- RSVP is a local demo and does not send or store responses.

**Next**
- Open the running app in a browser and complete the viewport and interaction review.

**Approval:** Implementation approved; browser QA pending.

### Entry 004 — Keep local RSVP responses in the form only

**Date:** 28 December 2026  
**Time:** 21:17 IST (UTC+05:30)  
**Phase:** Phase 5 — Quality assurance  
**Status:** Completed; build remains blocked by dependency installation.

**Added**
- Nothing.

**Changed**
- Removed the local RSVP console output; the demo now gives feedback without logging guest response fields.

**Removed**
- Unused form reset binding and local response logging.

**Decisions**
- Keep the RSVP demo ephemeral and avoid writing response details to console or server storage.

**Files added**
- Nothing.

**Files changed**
- `src/components/invitation/InvitationExperience.tsx`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- None.

**Tests / build**
- No additional build run; the preceding build could not start because Next.js was unavailable after npm installation failed.

**Known issues / blockers**
- Dependency installation and browser QA remain blocked by npm registry connectivity.

**Next**
- Restore registry connectivity, install dependencies, then run the production build and responsive checks.

**Approval:** Implementation approved; verification remains blocked.

### Entry 003 — Accessibility pass and dependency verification blocker

**Date:** 28 December 2026  
**Time:** 21:16 IST (UTC+05:30)  
**Phase:** Phase 5 — Quality assurance  
**Status:** Blocked on dependency installation; source review improvements applied.

**Added**
- Added keyboard focus and Escape handling for the intro dialog.
- Added initial focus and focus transfer to the revealed invitation heading.
- Added numeric RSVP guest parsing at the input boundary.

**Changed**
- Clarified the local RSVP success message so it does not imply that the response is stored.
- Pinned dependencies to compatible versions represented in the local npm cache after registry access failed.
- Updated the current project snapshot to reflect implementation and QA status.

**Removed**
- Nothing.

**Decisions**
- Kept the source implementation in place while avoiding a fabricated build result.
- The repository does not currently contain a usable Next.js install or generated package lock.

**Files added**
- Nothing.

**Files changed**
- `package.json`
- `src/components/invitation/InvitationExperience.tsx`
- `src/lib/validation.ts`
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- No successful dependency install. The manifest now pins versions compatible with the available cached package versions.
- No dependencies removed.

**Tests / build**
- Command: `npm install --offline`
- Result: Failed with `ENOTCACHED` because npm package metadata for `@hookform/resolvers` was unavailable in the local cache.
- Command: `npm install` with registry access
- Result: Failed with `ECONNRESET`; npm left a partial, unusable `node_modules` directory.
- Command: `npm run build`
- Result: Could not start because `next` was not installed (`next is not recognized`).
- Responsive browser checks were not run.

**Known issues / blockers**
- npm registry connectivity must be restored before install and production build verification.
- Font fetching and TypeScript/runtime issues remain unverified until a real build can run.

**Next**
- Run `npm install` once registry access is available, then run `npm run build` and complete browser checks at 360, 390, 430, tablet, and desktop widths.

**Approval:** Implementation approved; verification remains blocked.

### Entry 002 — Initial invitation implementation

**Date:** 28 December 2026  
**Time:** 21:07 IST (UTC+05:30)  
**Phase:** Phases 1–4 — Foundation, visual development, invitation content, interactions  
**Status:** First implementation pass complete; dependency installation and production verification pending.

**Added**
- Created a Next.js App Router and TypeScript application foundation with metadata and responsive global styling.
- Added central event content, theme tokens and motion settings.
- Added an original SVG/CSS stationery direction with envelope, seal, monogram, arch, botanical linework and bilingual invitation scenes.
- Added programmatic weekday display and an all-day calendar download using only the confirmed event date.
- Added a clearly labelled local-only RSVP demo with schema validation.
- Added responsive section navigation, scroll progress, skip intro, reduced-motion handling, and placeholder-aware venue controls.

**Changed**
- No previous application code existed. Added the initial application implementation.

**Removed**
- Nothing.

**Decisions**
- Omitted music controls because no audio asset was supplied.
- Kept address copy and map actions unavailable while venue details remain placeholders.
- Calendar export contains the confirmed all-day date and states that time and venue details will follow.
- Used GSAP for the envelope sequence and Motion for RSVP feedback; Lenis was not added because native scrolling is sufficient for this pass.

**Files added**
- `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `.gitignore`
- `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`
- `src/components/artwork/Monogram.tsx`
- `src/components/invitation/InvitationExperience.tsx`
- `src/config/event.ts`, `src/config/theme.ts`, `src/config/motion.ts`
- `src/lib/calendar.ts`, `src/lib/validation.ts`

**Files changed**
- `03_PROGRESS_LOG.md`

**Dependencies added/removed**
- Declared Next.js, React, TypeScript, Tailwind CSS, GSAP, Motion, Lucide React, React Hook Form, Zod, and the Zod resolver. Installation is pending registry access.
- No dependencies removed.

**Tests / build**
- Dependency installation was attempted in the sandbox and stalled without output. An escalated npm install request is pending.
- No production build has run yet.

**Known issues / blockers**
- Must complete dependency installation and run the production build before assessing compiler and font-fetch issues.
- Visual checks at target viewport sizes and interaction/accessibility checks remain pending.

**Next**
- Complete npm installation, fix any install/build issues, and perform responsive and interaction review.

**Approval:** Implementation approved by user; verification in progress.

### Entry 001 --- Project brief and context documentation established

**Date:** 28 December 2026\
**Time:** 20:37 IST (UTC+05:30)\
**Phase:** Phase 1 --- Project audit and creative foundation\
**Status:** Context documentation prepared; implementation not started.

**Added** - Defined the project as a premium interactive bilingual
Indian engagement invitation. - Recorded confirmed couple names and
event date. - Defined editable placeholders for venue name, address,
time and city. - Defined the contemporary Indian luxury creative
direction. - Recorded initial colour palette and typography
candidates. - Defined the six-scene guest journey: envelope, grand
reveal, invitation message, event details, RSVP and closing. - Defined
the proposed motion and interaction system. - Defined recommended
technical stack and suggested component architecture. - Established
anti-AI-slop, cultural authenticity, accessibility, responsive and
engineering standards. - Established a portable handoff protocol for
Codex and other coding agents. - Established this chronological progress
log and its update rules.

**Changed** - No existing website files changed. - No existing design
assets changed.

**Removed** - Nothing.

**Dependencies** - None installed or removed. - All library references
are recommendations pending repository audit and compatibility review.

**Files created** - `01_PROJECT_MASTER_CONTEXT.md` -
`02_DESIGN_RULES_AND_ENGINEERING_STANDARDS.md` - `03_PROGRESS_LOG.md`

**Tests / build** - No application code exists in this entry's recorded
work. - No tests or production build were run.

**Next** 1. Supply the three context files to Codex. 2. Ask Codex to
read all three before acting. 3. Ask Codex to inspect the repository and
report the existing structure and dependencies. 4. Request a Phase 1
implementation plan. 5. Review and approve the plan before
implementation.

**Approval:** Awaiting user review.

------------------------------------------------------------------------

## Entry template for future updates

Copy this template for each new meaningful work session and place the
new entry above older entries.

``` text
### Entry [next number] — [short descriptive title]

**Date:** YYYY-MM-DD
**Time:** HH:MM TZ (UTC offset)
**Phase:** [phase]
**Status:** [planned / in progress / completed / blocked / reverted]

**Added**
- ...

**Changed**
- ...

**Removed**
- ...

**Decisions**
- ...

**Files added**
- ...

**Files changed**
- ...

**Files removed**
- ...

**Dependencies added/removed**
- ...

**Tests / build**
- Command:
- Result:

**Known issues / blockers**
- ...

**Next**
- ...

**Approval:** [approved / awaiting approval / not required]
```

------------------------------------------------------------------------

## Important recordkeeping rules

1.  Append; do not erase history.
2.  Record removals explicitly, including removed components, assets,
    dependencies and features.
3.  Distinguish planned work from completed work.
4.  Include exact file paths when known.
5.  Record test commands and real outcomes.
6.  Record design changes and the reason for them.
7.  Record rejected approaches when they materially affect future
    decisions.
8.  Use the actual date/time and timezone; never invent timestamps.
9.  If a change is reverted, record both the original change and the
    reversal.
10. Keep this file concise enough to scan but detailed enough for a new
    coding agent to understand the project's current state without
    reading every historical chat.
