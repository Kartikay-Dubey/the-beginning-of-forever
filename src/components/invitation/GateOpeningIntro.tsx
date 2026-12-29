"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useReducedMotion } from "motion/react";
import { JasmineGarland, MiniatureCorner, PalaceDiyaLamp } from "@/components/artwork/Monogram";
import { RoyalGate } from "@/components/invitation/RoyalGate";
import { setupGateParallax } from "@/components/motion/InvitationMotion";

export type GateState =
  | "CLOSED"
  | "SEAL_PRESSED"
  | "SEAL_RELEASED"
  | "OPENING"
  | "REVEALING"
  | "OPENED";

interface GateOpeningIntroProps {
  shellRef: React.RefObject<HTMLDivElement | null>;
  onUserInteract?: () => void;
  onOpened: (animateHero: boolean) => void;
}

export function GateOpeningIntro({
  shellRef,
  onUserInteract,
  onOpened,
}: GateOpeningIntroProps) {
  const [gateState, setGateState] = useState<GateState>("CLOSED");
  const overlayRef = useRef<HTMLDivElement>(null);
  const gateRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const heroTriggeredRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  // Lock body scroll while the gate overlay is active; restore immediately on OPENED or unmount.
  useEffect(() => {
    if (gateState === "OPENED") {
      document.body.style.overflow = "";
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [gateState]);

  const finishImmediately = useCallback(
    (animateHero: boolean) => {
      timelineRef.current?.kill();
      timelineRef.current = null;
      if (shellRef.current) {
        gsap.set(shellRef.current, { clearProps: "transform,opacity" });
      }
      setGateState("OPENED");
      document.body.style.overflow = "";
      onOpened(animateHero);
    },
    [shellRef, onOpened],
  );

  const handleActivateSeal = useCallback(() => {
    if (gateState !== "CLOSED") return;

    onUserInteract?.();

    if (shouldReduceMotion) {
      finishImmediately(false);
      return;
    }

    const overlay = overlayRef.current;
    const gate = gateRef.current;
    const leftDoor = leftPanelRef.current;
    const rightDoor = rightPanelRef.current;
    const seal = sealRef.current;

    if (!overlay || !gate || !leftDoor || !rightDoor || !seal) {
      finishImmediately(true);
      return;
    }

    const isMobile = window.matchMedia("(max-width: 640px)").matches;
    const crackPath = seal.querySelector<SVGPathElement>(".wax-seal-crack");
    const sealLeftHalf = seal.querySelector(".wax-seal-half--left");
    const sealRightHalf = seal.querySelector(".wax-seal-half--right");
    const sealMonogram = seal.querySelector(".wax-seal-monogram");
    const gateGlow = gate.querySelector(".gate-cinematic-glow");
    const gateText = overlay.querySelectorAll(".gate-prompt, .gate-stage-decor");

    if (crackPath) {
      try {
        const len = crackPath.getTotalLength();
        gsap.set(crackPath, { strokeDasharray: len, strokeDashoffset: len, autoAlpha: 1 });
      } catch {
        // Ignore if path has zero length.
      }
    }

    if (shellRef.current) {
      gsap.set(shellRef.current, { opacity: 0.15, scale: 0.93, transformOrigin: "50% 35%" });
    }

    setGateState("SEAL_PRESSED");

    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onComplete: () => {
        setGateState("OPENED");
      },
    });
    timelineRef.current = tl;

    // Phase 1: Wax seal press & unhurried hairline crack
    tl.to(seal, { scale: 0.9, duration: 0.28, ease: "power2.inOut" });
    if (crackPath) {
      tl.to(crackPath, { strokeDashoffset: 0, duration: 0.38, ease: "power2.out" }, "<0.08");
    }

    // Phase 2: Seal separates gracefully + subtle gate tension response
    tl.call(() => setGateState("SEAL_RELEASED"))
      .to(seal, { scale: 1, duration: 0.22, ease: "power2.out" })
      .to(sealMonogram, { autoAlpha: 0, scale: 0.85, duration: 0.34 }, "release")
      .to(sealLeftHalf, { x: -20, y: 8, rotate: -12, autoAlpha: 0, duration: 0.62, ease: "power2.inOut" }, "release")
      .to(sealRightHalf, { x: 20, y: 8, rotate: 12, autoAlpha: 0, duration: 0.62, ease: "power2.inOut" }, "release")
      .to(gateText, { autoAlpha: 0, y: 10, duration: 0.52, ease: "power2.inOut" }, "release+=0.08")
      .to(gate, { scale: 1.015, duration: 0.36, ease: "power2.out" }, "release+=0.2");

    // Phase 3 & 4: Both palace doors swing open smoothly in 3D + warm threshold light blooms
    tl.call(() => setGateState("OPENING"))
      .to(
        leftDoor,
        {
          rotationY: isMobile ? -95 : -106,
          duration: 2.0,
          ease: "power2.inOut",
          transformOrigin: "0% 50%",
        },
        "doors",
      )
      .to(
        rightDoor,
        {
          rotationY: isMobile ? 95 : 106,
          duration: 2.0,
          ease: "power2.inOut",
          transformOrigin: "100% 50%",
        },
        "doors",
      );

    if (gateGlow) {
      tl.fromTo(
        gateGlow,
        { autoAlpha: 0, scale: 0.72 },
        { autoAlpha: 1, scale: 1.15, duration: 1.5, ease: "power2.out" },
        "doors+=0.25",
      );
    }

    // Phase 5 & 6: Camera glides through the open threshold as invitation emerges
    tl.call(
      () => {
        setGateState("REVEALING");
        if (!heroTriggeredRef.current) {
          heroTriggeredRef.current = true;
          onOpened(true);
        }
      },
      undefined,
      "doors+=0.7",
    );

    if (shellRef.current) {
      tl.to(
        shellRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 1.75,
          ease: "power2.out",
          clearProps: "transform,opacity",
        },
        "doors+=0.7",
      );
    }

    tl.to(
      gate,
      {
        scale: isMobile ? 1.16 : 1.24,
        autoAlpha: 0,
        duration: 1.25,
        ease: "power2.inOut",
      },
      "doors+=1.05",
    ).to(
      overlay,
      {
        autoAlpha: 0,
        duration: 1.0,
        ease: "power2.inOut",
        pointerEvents: "none",
      },
      "doors+=1.25",
    );
  }, [gateState, onUserInteract, shouldReduceMotion, finishImmediately, shellRef, onOpened]);

  const handleSkip = useCallback(() => {
    if (gateState === "OPENED") return;
    onUserInteract?.();
    finishImmediately(!shouldReduceMotion);
  }, [gateState, onUserInteract, finishImmediately, shouldReduceMotion]);

  // Keyboard accessibility: Focus seal, Escape to skip, Tab trap inside dialog.
  useEffect(() => {
    if (gateState === "OPENED") return;
    sealRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleSkip();
        return;
      }
      if (e.key !== "Tab" || !overlayRef.current) return;
      const controls = overlayRef.current.querySelectorAll<HTMLElement>("button:not(:disabled)");
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [gateState, handleSkip]);

  useEffect(() => {
    if (gateState !== "CLOSED" || shouldReduceMotion) return;
    return setupGateParallax(overlayRef.current);
  }, [gateState, shouldReduceMotion]);

  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
    };
  }, []);

  if (gateState === "OPENED") return null;

  return (
    <div
      ref={overlayRef}
      className="intro-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Enter the engagement invitation"
      data-gate-state={gateState}
    >
      <MiniatureCorner className="intro-frame-corner intro-frame-corner--tl" />
      <MiniatureCorner className="intro-frame-corner intro-frame-corner--tr" />
      <MiniatureCorner className="intro-frame-corner intro-frame-corner--bl" />
      <MiniatureCorner className="intro-frame-corner intro-frame-corner--br" />
      <div className="gate-stage">
        <div className="gate-stage-decor gate-stage-garlands" aria-hidden="true">
          <JasmineGarland className="gate-garland gate-garland--left" />
          <JasmineGarland className="gate-garland gate-garland--right" />
        </div>
        <div className="gate-stage-decor gate-stage-flank gate-stage-flank--left" aria-hidden="true">
          <PalaceDiyaLamp className="gate-diya-lamp" />
        </div>
        <RoyalGate
          ref={gateRef}
          leftPanelRef={leftPanelRef}
          rightPanelRef={rightPanelRef}
          sealRef={sealRef}
          onActivateSeal={handleActivateSeal}
          sealDisabled={gateState !== "CLOSED"}
        />
        <div className="gate-stage-decor gate-stage-flank gate-stage-flank--right" aria-hidden="true">
          <PalaceDiyaLamp className="gate-diya-lamp" />
        </div>
      </div>
      <p className="gate-prompt">
        <span aria-hidden="true" />
        <i>Open the doors to our celebration</i>
        <span aria-hidden="true" />
      </p>
      <button className="skip-intro" type="button" onClick={handleSkip}>
        Skip intro <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
