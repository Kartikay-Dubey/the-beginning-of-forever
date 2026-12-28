# Project Master Context --- Shreya & Kratarth Engagement Invitation

**Project:** Premium Interactive Indian Engagement Invitation\
**Project identity:** The Beginning of Forever\
**Couple:** Shreya Mishra × Kratarth Dubey\
**Event:** Engagement Ceremony\
**Event date:** 26 February 2027\
**Document role:** Primary source of truth for project purpose, event
facts, creative direction, architecture, scope and product behaviour.

> Read this document first. It is the authoritative project brief. If a
> detail is marked as a placeholder or undecided, do not invent it.

------------------------------------------------------------------------

## 1. Project overview

Create a premium, interactive, bilingual (English and Hindi) digital
invitation for the engagement ceremony of **Shreya Mishra and Kratarth
Dubey**.

This is not a generic wedding landing page, a dashboard, a static card
pasted into a webpage, or an AI-generated visual collage. It should feel
like a bespoke digital invitation commissioned from a high-end Indian
wedding stationery studio.

The experience should combine: - The cultural warmth and visual
vocabulary of traditional Indian wedding invitations. - Contemporary
editorial art direction and typography. - Carefully composed ornamental
artwork. - Cinematic but restrained motion design. - Meaningful,
accessible interactions. - Excellent mobile performance and
presentation.

The site is an invitation experience first. Every design and engineering
decision should support the guest's experience.

## 2. Confirmed event information

  Field               Confirmed value
  ------------------- --------------------------------------------
  Bride               Shreya Mishra
  Groom               Kratarth Dubey
  Event               Engagement Ceremony
  Date                26 February 2027
  Language            English + Hindi
  Format              Interactive website
  Couple photograph   Not available; do not fabricate one
  Venue name          `[VENUE NAME]` --- editable placeholder
  Venue address       `[VENUE ADDRESS]` --- editable placeholder
  Event time          `[EVENT TIME]` --- editable placeholder
  City                `[CITY]` --- editable placeholder

The venue and time are intentionally unknown. Keep them editable in one
central configuration file. Never silently replace them with invented
information.

The date is confirmed. Display it consistently as **26 February 2027**.
Calculate or verify the weekday in code rather than typing an unverified
weekday.

## 3. Creative direction

### Selected direction

**Contemporary Indian Luxury**

This direction is not Western minimalism with a few Indian decorations
added. It should have a recognisably Indian visual foundation,
interpreted with contemporary restraint.

### Visual references and vocabulary

Use these as sources of design language, not as templates to copy: -
Indian miniature painting and fine botanical illustration. - Mughal
floral ornamentation. - Carved Indian architectural arches. -
Jaali-inspired geometry and latticework. - Lotus and other culturally
appropriate floral motifs. - Traditional Indian stationery, borders and
ornamental dividers. - Antique printed-paper and subtle foil finishes.

Create an original and coherent visual system. Do not mix unrelated
motifs simply because they are individually attractive.

### Initial palette

  Token            Hex         Intended role
  ---------------- ----------- -------------------------------
  Warm Ivory       `#F6F0E5`   Main paper/background
  Sindoor Red      `#9C352F`   Selective accent and emphasis
  Antique Gold     `#C19A58`   Fine ornamental details
  Forest Green     `#344B3D`   Secondary accent
  Espresso Brown   `#302720`   Primary text

Use gold as restrained antique foil/printed detailing, not bright yellow
gradients. The palette may be refined during visual development, but
changes must be documented in the progress log.

### Typography direction

Candidate English display fonts: - Cormorant Garamond - Playfair
Display - DM Serif Display

Candidate supporting fonts: - DM Sans - Manrope

Candidate Devanagari fonts: - Noto Serif Devanagari - Tiro Devanagari
Hindi

Choose a small, complementary font system. Verify actual glyph coverage,
weights, line-height and rendering for both scripts. Do not fake Hindi
styling with Latin fonts. Use `next/font` where suitable.

## 4. Content and bilingual writing

The invitation must support English and Hindi naturally. The two
languages should feel intentionally designed together, not like an
afterthought or a literal machine translation.

Suggested initial copy (subject to editorial refinement):

**Auspicious heading:**\
`॥ श्री गणेशाय नमः ॥`

**English:**\
"With the blessings of our families, we joyfully invite you to celebrate
the beginning of a beautiful new chapter in the lives of Shreya and
Kratarth."

**Hindi:**\
"परिवारजनों के स्नेह एवं आशीर्वाद के साथ, शुभ सगाई समारोह के इस मंगल अवसर पर आपकी
उपस्थिति सादर आमंत्रित है।"

**Closing English:**\
"Your presence, blessings and good wishes will make our celebration even
more special."

**Closing Hindi:**\
"आपका स्नेह और आशीर्वाद हमारे लिए अनमोल है।"

Use culturally appropriate, grammatically correct Hindi. Preserve the
names exactly as supplied: Shreya Mishra and Kratarth Dubey. Do not
invent family names, hosts, titles, religious claims or personal
details.

## 5. Guest journey and information architecture

The invitation should tell one continuous visual story. The following
scenes are the intended content structure; the final layout may vary if
the creative direction benefits from a better composition.

### Scene 01 --- Envelope / opening

-   Warm ivory paper-like background.
-   Custom monogram: `S × K`.
-   Bespoke envelope illustration and wax seal.
-   Fine ornamental corner details.
-   Guest activates the seal/envelope to open.
-   Envelope flap opens and invitation card emerges.
-   Provide a visible **Skip Intro** option.
-   Make the interaction usable by touch and keyboard.

### Scene 02 --- Grand reveal

-   Auspicious heading: `॥ श्री गणेशाय नमः ॥`.
-   Original architectural arch or ornamental framing.
-   Main title: **THE BEGINNING OF FOREVER**.
-   Couple names: **SHREYA MISHRA × KRATARTH DUBEY**.
-   Event label: **ENGAGEMENT CEREMONY**.
-   Date: **26 FEBRUARY 2027**.
-   Couple names must be the visual focal point.

### Scene 03 --- Invitation message

-   Present the approved English and Hindi invitation message.
-   Use refined typography and intentional bilingual composition.
-   Avoid dense paragraphs and unnecessary decorative clutter.

### Scene 04 --- Event details

-   Date, time, venue name, address and city.
-   Add to Calendar action.
-   Open Location action, once a real address or map URL is supplied.
-   Copy Address action.
-   Keep the venue presentation integrated into the stationery
    aesthetic, not a generic dashboard card.

### Scene 05 --- RSVP

-   Guest name.
-   Attendance response.
-   Number of guests, with sensible validation.
-   Optional message.
-   Clear validation and success feedback.
-   Initial version may use a clearly labelled demo/local submission
    flow. Do not claim data is stored or delivered unless a real backend
    is connected and tested.

### Scene 06 --- Closing

-   Closing blessing/message in both languages.
-   Final ornamental illustration.
-   Shreya & Kratarth signature.
-   Graceful, restrained closing transition.

## 6. Interaction and motion design

### Motion responsibilities

Use a clear division of responsibility: - **GSAP:** orchestrated
sequences, envelope mechanics, reveal timelines, SVG drawing and
selected scroll-linked animation. - **Motion:** small UI transitions,
state changes, hover/tap feedback and accessible component-level
motion. - **Lenis:** optional smooth scrolling, only if it works
reliably with native navigation, accessibility and GSAP ScrollTrigger.
Do not force it into the project.

Avoid running competing animation systems on the same element. Keep
motion ownership explicit.

### Planned interactions

-   Wax seal press.
-   Envelope opening and card emergence.
-   Skip intro.
-   Staggered reveal of names and invitation copy.
-   Selective SVG ornamental line drawing.
-   Scroll progress indicator if it adds value.
-   Optional background music toggle.
-   Add to Calendar.
-   Open venue location.
-   Copy venue address.
-   RSVP form and confirmation.
-   Return-to-top only if useful.

Music must never autoplay. Provide an obvious playback state and sound
toggle. Do not add interactions just to inflate feature count.

### Motion principles

-   Motion should explain, reveal or reinforce the content.
-   Use refined easing and coherent timing.
-   Avoid cartoon bounce, random floating objects, excessive parallax,
    gratuitous particles and endless decorative loops.
-   Respect `prefers-reduced-motion`.
-   Provide a usable experience if animation is disabled or fails.
-   Clean up GSAP timelines, ScrollTriggers and event listeners
    correctly.

## 7. Recommended technical architecture

Preferred stack: - Next.js with App Router. - TypeScript. - Tailwind
CSS. - GSAP and ScrollTrigger. - Motion (`motion` / Motion for React). -
Lenis only if justified and compatible. - Lucide React for functional
interface icons. - React Hook Form and Zod for RSVP form handling. -
Howler.js only if an actual audio track is supplied and music controls
are implemented. - `next/font` for typography. - Vercel as the intended
deployment platform.

SVG and CSS should do most of the ornamental work. Canvas is optional
and should only be introduced for a specific, justified visual effect.
Lottie/dotLottie is optional; use it only when a high-quality, relevant
animation asset exists. Do not add libraries speculatively.

Use current stable, mutually compatible versions after checking the
existing project. Do not upgrade or replace dependencies without reason.

### Architecture principles

-   Keep event content in a central configuration file.
-   Keep design tokens in one place.
-   Keep motion settings and animation utilities centralised.
-   Use reusable, semantic components.
-   Use server components by default; add client components only where
    interaction requires them.
-   Avoid unnecessary global state.
-   Avoid hydration mismatches.
-   Keep assets local and organised where licensing and size permit.
-   Add metadata and basic SEO.
-   Make all visible controls functional.

Suggested structure (adapt when justified):

``` text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    invitation/
      EnvelopeIntro.tsx
      WaxSeal.tsx
      InvitationReveal.tsx
      CoupleIntroduction.tsx
      InvitationMessage.tsx
      EventDetails.tsx
      RSVPSection.tsx
      ClosingSection.tsx
    artwork/
      OrnamentalArch.tsx
      FloralBorder.tsx
      LotusMotif.tsx
      DecorativeDivider.tsx
      Monogram.tsx
    motion/
      EnvelopeTimeline.ts
      RevealAnimations.ts
      ScrollAnimations.ts
    ui/
      MusicToggle.tsx
      ScrollProgress.tsx
      SectionNavigation.tsx
  config/
    event.ts
    theme.ts
    motion.ts
  lib/
    calendar.ts
    validation.ts
    utils.ts
  public/
    textures/
    illustrations/
    audio/
```

## 8. Responsive and accessibility requirements

Mobile-first is mandatory. Most guests are expected to open the
invitation from a messaging app on a phone.

Test at minimum: - 360px width. - 390px width. - 430px width. -
Tablet. - Desktop.

Requirements: - No horizontal overflow. - Readable Hindi and English
text. - Correctly scaled artwork. - Touch-friendly controls. - Visible
keyboard focus. - Semantic buttons and links. - Accessible form labels
and errors. - Sufficient contrast. - Reduced-motion support. - No
essential information hidden behind animation. - No autoplay audio. -
Good loading and runtime performance.

The desktop experience should feel like a premium digital exhibition.
The mobile experience should feel like holding and opening a beautiful
invitation.

## 9. Performance and quality

-   Optimise images, fonts and SVGs.
-   Avoid oversized video or animation assets.
-   Avoid unnecessary client-side JavaScript.
-   Avoid layout shifts during the opening sequence.
-   Lazy-load non-critical assets where appropriate.
-   Ensure all animations can be interrupted or skipped where needed.
-   Test production build and runtime.
-   Test every visible interaction.
-   Do not report a feature as complete unless it has been implemented
    and tested.

## 10. Project delivery phases

1.  **Foundation and audit:** inspect repository, identify stack and
    constraints, define design tokens, typography, architecture and
    implementation plan.
2.  **Visual foundation:** envelope, wax seal, monogram, ornamental SVG
    system, main reveal.
3.  **Invitation content:** couple introduction, bilingual message,
    event details, RSVP and closing.
4.  **Interactions and motion:** timelines, transitions, music controls
    if audio is supplied, calendar/location actions and form validation.
5.  **QA:** responsive checks, accessibility, reduced motion,
    performance, production build and interaction testing.
6.  **Final polish:** visual consistency, spacing, typography, animation
    timing and delivery review.

## 11. Rules for AI coding agents

Any coding agent (Codex, another editor agent or a future assistant)
must: - Read this file and
`02_DESIGN_RULES_AND_ENGINEERING_STANDARDS.md` before making changes. -
Read `03_PROGRESS_LOG.md` to understand the latest recorded decisions
and project state. - Treat the three context files as the handoff
package and first source of project context. - Inspect only the relevant
source files after reading the context; do not assume the context files
replace necessary code inspection. - Never overwrite existing work
without inspecting it. - Never invent event details or claim an
unimplemented integration works. - Make the smallest justified change
that meets the task. - Update the progress log after each meaningful
change, including additions, removals, modifications, decisions, tests
and date/time. - If project files contradict these documents, report the
conflict and propose a resolution rather than silently choosing. -
Preserve the project's visual identity across future events and editors.

## 12. Current project status

The creative direction and event facts above are the confirmed starting
brief. The implementation status must be taken from
`03_PROGRESS_LOG.md`, not inferred from this document.

**The first coding-agent task is repository audit and a Phase 1 plan. Do
not implement the entire site before the plan is reviewed and
approved.**
