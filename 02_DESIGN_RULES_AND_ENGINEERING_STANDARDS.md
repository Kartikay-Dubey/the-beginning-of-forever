# Design Rules & Engineering Standards

**Project:** Shreya Mishra × Kratarth Dubey --- Engagement Invitation\
**Purpose:** Portable, editor-independent rules for every coding agent
working on this project.

> This document is mandatory. Read it before changing design, code,
> assets, content or dependencies. These rules exist to prevent generic
> AI-looking output and protect the project's visual quality.

------------------------------------------------------------------------

## 1. The non-negotiable design standard

The result must look art-directed by a skilled designer with knowledge
of Indian wedding stationery, typography and visual composition.

It must not look like: - A generic AI-generated landing page. - A SaaS
dashboard repurposed as an invitation. - A template assembled from
repeated cards. - A collection of unrelated decorative assets. - A
Western minimalist page with a random Indian motif pasted on top. - A
page filled with gradients, glass panels, floating blobs or meaningless
animation.

**Design with intention.** Every motif, border, typeface, colour,
transition and interaction must have a reason.

## 2. Cultural and visual authenticity

### Do

-   Use a coherent Indian visual vocabulary.
-   Draw from Indian miniature art, Mughal floral ornament, carved
    architecture, jaali geometry, lotus motifs and traditional
    stationery.
-   Prefer custom SVG artwork with consistent stroke, detail and
    proportions.
-   Use ornamentation as framing and hierarchy, not as visual noise.
-   Respect the visual and cultural meaning of motifs.
-   Make the composition feel crafted, printed and considered.

### Do not

-   Mix motifs from unrelated traditions without a coherent reason.
-   Use random mandalas, paisleys, peacocks, elephants or temples as
    generic decoration.
-   Use religious symbols as arbitrary filler.
-   Invent cultural claims or religious details.
-   Use emoji as a substitute for illustration.
-   Use AI-generated fake people or couple photographs.
-   Use low-quality, mismatched or unlicensed stock artwork.

## 3. Anti-AI-slop visual rules

1.  No generic gradient backgrounds unless a very specific, art-directed
    use is justified.
2.  No default glassmorphism.
3.  No random floating blobs or particles.
4.  No excessive drop shadows.
5.  No fake metallic gold gradients. Gold should be restrained and
    print-inspired.
6.  No repeated generic rounded cards for every content section.
7.  No arbitrary icon decorations.
8.  No oversized headings that break the composition.
9.  No random font combinations.
10. No stock-photo hero section.
11. No fabricated couple image.
12. No decorative elements that compete with the couple's names.
13. No constant motion for the sake of motion.
14. No excessive parallax or scroll-jacking.
15. No visual effects that reduce legibility or performance.

A design may be simple, but it must not be generic. A design may be
ornate, but it must not be cluttered.

## 4. Composition and hierarchy

-   The couple's names are the main visual focal point.
-   Event type and date must be immediately understandable.
-   Invitation copy must remain readable and appropriately paced.
-   Use negative space deliberately.
-   Establish consistent margins, alignment and spacing.
-   Use borders and ornaments to frame content, not trap it.
-   Avoid giving every section the same layout.
-   Create variation through editorial composition, scale, illustration
    and spacing---not through random effects.
-   Ensure the invitation works as a complete experience when viewed
    from top to bottom.

## 5. Colour rules

Initial palette: - Ivory `#F6F0E5` - Sindoor `#9C352F` - Antique Gold
`#C19A58` - Forest `#344B3D` - Espresso `#302720`

Rules: - Use ivory as the principal paper/background tone. - Use sindoor
red selectively for meaningful emphasis. - Use antique gold for thin
lines, details and restrained foil-like accents. - Use forest green
sparingly as a secondary accent. - Use espresso for readable text. -
Check contrast, especially for small text and Hindi glyphs. - Do not
introduce new accent colours without a clear reason. - If the palette
changes, update the theme tokens and progress log.

## 6. Typography rules

-   Use a deliberate type scale and a limited font family system.
-   Display typography should feel editorial, graceful and legible.
-   Supporting text must be easy to read on a phone.
-   Use a real Devanagari typeface with verified glyph coverage.
-   Do not imitate Hindi using a Latin typeface.
-   Check line breaks and spacing in both languages.
-   Avoid all-caps for long supporting copy.
-   Do not use too many weights or font families.
-   Never sacrifice legibility for decorative styling.
-   Verify that names render correctly and consistently.

## 7. Artwork and asset standards

Preferred formats and use: - **SVG:** arches, borders, dividers, floral
linework, monogram and ornamental details. - **CSS:** paper texture
overlays, simple masks and subtle surface treatment. - **Raster
images:** only when they are high quality, relevant, licensed and
necessary. - **Audio:** only when a real track is supplied or approved.

Asset requirements: - Maintain a consistent illustration style. - Use
clean, reusable SVG components. - Keep SVGs responsive and crisp. -
Optimise file size. - Use descriptive filenames. - Record the
origin/licence of external assets. - Do not use an external asset if its
licence or usage rights are unclear. - Do not generate or imply a real
photograph of the couple.

## 8. Motion and interaction standards

### Library ownership

-   GSAP owns complex, sequenced cinematic timelines.
-   Motion owns small UI transitions and component-level interaction
    feedback.
-   Lenis is optional and must not interfere with accessibility, native
    scrolling or ScrollTrigger.
-   Do not animate the same property on the same element with multiple
    libraries at once.

### Good motion

-   Motion reveals content or communicates state.
-   Use smooth, restrained easing.
-   Keep timings consistent across scenes.
-   Make the envelope feel physical without making it cartoonish.
-   Use staggered text reveals sparingly.
-   Animate SVG details only where the effect adds craft and meaning.
-   Allow the user to skip the intro.
-   Respect reduced-motion preferences.

### Bad motion

-   Random floating decorations.
-   Endless spinning ornaments.
-   Constant bouncing.
-   Excessive parallax.
-   Scroll hijacking.
-   Overlong intro that blocks access to information.
-   Motion that makes text hard to read.
-   Animation that causes layout shifts or poor mobile performance.

Every interactive control must work. Do not render a button that has no
action.

## 9. Interaction standards

-   Use semantic buttons for actions and links for navigation.
-   Provide visible hover, focus, pressed and disabled states where
    appropriate.
-   Make touch targets comfortable on mobile.
-   Do not rely on hover for essential information.
-   Keep music off until the guest explicitly starts it.
-   Clearly communicate music playback state.
-   Make copy-address feedback understandable.
-   Calendar and map actions must use real event configuration values.
-   Do not show a map action as functional when the venue is still a
    placeholder.
-   RSVP demo submissions must be clearly identified as demo/local and
    must not imply server delivery.
-   Avoid asking guests for unnecessary personal information.

## 10. Bilingual content standards

-   English and Hindi must both be first-class content.
-   Use natural, respectful and grammatically correct Hindi.
-   Do not use awkward literal translations.
-   Preserve the supplied names exactly.
-   Do not invent hosts, family details, titles, venue, timings or other
    facts.
-   Keep both scripts legible at mobile sizes.
-   Ensure the two languages have a coherent visual hierarchy.
-   Use an appropriate Devanagari font and test its actual rendering.

## 11. Responsive and accessibility standards

Mobile-first is mandatory.

Test: - 360px. - 390px. - 430px. - Tablet. - Desktop.

Accessibility: - Semantic HTML. - Keyboard-operable interactions. -
Visible focus indicators. - Accessible labels and form errors. -
Sufficient colour contrast. - Reduced-motion support. - No autoplay
audio. - No essential information available only through animation. -
Respect browser zoom and text scaling. - Use appropriate ARIA only when
native semantics are insufficient.

Performance: - Avoid oversized assets. - Avoid unnecessary JavaScript. -
Avoid layout shift. - Lazy-load non-critical media. - Keep animation
smooth on ordinary mobile devices. - Avoid continuous CPU-heavy
effects. - Check console errors and production build.

## 12. Engineering standards

-   Use TypeScript and maintain useful types.
-   Prefer small, composable components.
-   Keep event content in a central configuration file.
-   Keep theme tokens in a central location.
-   Keep motion configuration centralised.
-   Avoid duplicate sources of truth.
-   Use server components by default in Next.js; use client components
    only when needed.
-   Avoid unnecessary dependencies.
-   Do not install a library merely because it is fashionable.
-   Check compatibility before installing or upgrading.
-   Avoid unsafe casts and suppressions unless documented and justified.
-   Clean up event listeners, observers, timelines and ScrollTriggers.
-   Keep code readable and maintainable.
-   Do not introduce dead code or unused packages.
-   Do not break existing functionality while improving the design.

## 13. Truthfulness and placeholder policy

The following are currently placeholders: - Venue name. - Venue
address. - Event time. - City. - RSVP backend destination. - Background
music asset.

Do not invent these values. Do not create fake links, map locations,
calendar details or backend success messages.

A demo RSVP flow must be explicitly labelled as a local/demo experience
until a real persistence mechanism is implemented and verified.

## 14. Agent handoff protocol

These documents are designed to be supplied to Codex or another coding
editor.

At the beginning of a task: 1. Read `01_PROJECT_MASTER_CONTEXT.md`. 2.
Read this file, `02_DESIGN_RULES_AND_ENGINEERING_STANDARDS.md`. 3. Read
`03_PROGRESS_LOG.md`. 4. Identify the current phase and latest
decisions. 5. Inspect only the relevant repository files needed for the
requested task. 6. Report any conflict between the documents and
repository before making risky changes.

Do not assume that reading these documents removes the need to inspect
relevant code. The documents provide project context and rules; source
inspection is still required to make safe code changes.

### Before implementation

-   State the intended scope.
-   Identify files likely to change.
-   Identify dependencies to add/remove, if any.
-   Explain significant visual or architectural decisions.
-   Ask for approval when the task or project workflow requires it.

### After implementation

-   Summarise what changed.
-   List files added, changed and removed.
-   List dependencies added or removed.
-   Report tests and build commands actually run, with results.
-   Report known issues and unfinished work.
-   Update `03_PROGRESS_LOG.md` with local date/time and the change
    summary.

Never claim tests passed if they were not run. Never claim a feature is
complete if it is only a mockup.

## 15. Definition of done

A feature is complete only when: - It matches the project's visual
identity. - It works on mobile and desktop. - It is keyboard-accessible
where applicable. - It respects reduced motion. - It has no broken or
misleading controls. - It uses real or clearly marked placeholder
data. - It introduces no avoidable console/build errors. - Its
implementation is maintainable. - The progress log has been updated.

The whole invitation is complete only after all scenes, interactions,
responsive states and production checks have been reviewed.

**When in doubt, choose cultural authenticity, clarity, restraint, craft
and usability over visual spectacle.**
