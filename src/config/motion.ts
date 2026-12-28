export const motionSettings = {
  introAutoOpenDelayMs: 700,
  introDuration: 1.15,
  ease: "power3.inOut",
  revealEase: "power3.out",
  zoomOutStartScaleDesktop: 1.18,
  zoomOutStartScaleMobile: 1.1,
  zoomOutDuration: 1.25,
  staggerStep: 0.09,
  reducedMotionQuery: "(prefers-reduced-motion: reduce)",
  uiTransition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const },
} as const;
