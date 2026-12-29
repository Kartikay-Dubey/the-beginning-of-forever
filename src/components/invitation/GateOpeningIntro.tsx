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
  onMusicStart?: () => void;
  onOpened: (animateHero: boolean) => void;
}

export function GateOpeningIntro({
  shellRef,
  onUserInteract,
  onMusicStart,
  onOpened,
}: GateOpeningIntroProps) {
  const [gateState, setGateState] = useState<GateState>("CLOSED");
  const overlayRef = useRef<HTMLDivElement>(null);
  const gateRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const doorAudioRef = useRef<HTMLAudioElement | null>(null);
  const heroTriggeredRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const doorAudio = new Audio("/audio/door-open.mp3");
    doorAudio.preload = "auto";
    doorAudio.volume = 0.72;
    doorAudioRef.current = doorAudio;

    return () => {
      doorAudio.pause();
      doorAudio.src = "";
      doorAudioRef.current = null;
    };
  }, []);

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
      if (doorAudioRef.current) {
        doorAudioRef.current.pause();
        doorAudioRef.current.currentTime = 0;
      }
      if (shellRef.current) {
        gsap.set(shellRef.current, { clearProps: "transform,opacity" });
      }
      setGateState("OPENED");
      document.body.style.overflow = "";
      onOpened(animateHero);
      onMusicStart?.();
    },
    [shellRef, onOpened, onMusicStart],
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
    const sealBody = seal.querySelector(".wax-seal-body");
    const sealMonogram = seal.querySelector(".wax-seal-monogram");
    const sealPetals = seal.querySelectorAll(".seal-petal");
    const gateGlow = gate.querySelector(".gate-cinematic-glow");
    const gateText = overlay.querySelectorAll(".gate-prompt, .gate-stage-decor");

    if (shellRef.current) {
      gsap.set(shellRef.current, { opacity: 0.15, scale: 0.93, transformOrigin: "50% 35%" });
    }

    setGateState("SEAL_PRESSED");

    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onComplete: () => {
        setGateState("OPENED");
        onMusicStart?.();
      },
    });
    timelineRef.current = tl;

    // Phase 1: Soft physical press on the wax seal
    tl.to(seal, { scale: 0.91, duration: 0.22, ease: "power2.inOut" });

    // Phase 2: Seal fades away as a stream of petals flies in a row across the screen
    tl.call(() => setGateState("SEAL_RELEASED"))
      .to(seal, { scale: 1.04, duration: 0.25, ease: "power2.out" })
      .to([sealBody, sealMonogram], { autoAlpha: 0, scale: 1.08, duration: 0.72, ease: "power2.inOut" }, "release")
      .fromTo(
        sealPetals,
        { x: -10, y: 8, scale: 0.35, rotate: -20, autoAlpha: 0 },
        {
          x: (i) => (isMobile ? 42 + i * 24 : 70 + i * 38),
          y: (i) => -55 - (i % 3) * 28 - i * 10,
          scale: 1,
          rotate: (i) => 28 + i * 18,
          keyframes: [
            { autoAlpha: 0.9, duration: 0.22 },
            { autoAlpha: 0.75, duration: 0.55 },
            { autoAlpha: 0, duration: 0.38 },
          ],
          duration: 1.15,
          stagger: 0.065,
          ease: "power1.out",
        },
        "release+=0.05",
      )
      .to(gateText, { autoAlpha: 0, y: 10, duration: 0.55, ease: "power2.inOut" }, "release+=0.12")
      .to(gate, { scale: 1.015, duration: 0.38, ease: "power2.out" }, "release+=0.25");

    // Phase 3 & 4: Heavy door foley audio syncs right as both palace doors swing open in 3D
    tl.call(
      () => {
        setGateState("OPENING");
        const audio = doorAudioRef.current;
        if (audio) {
          audio.currentTime = 0;
          void audio.play().catch(() => {});
        }
      },
      undefined,
      "doors-=0.06",
    )
      .to(
        leftDoor,
        {
          rotationY: isMobile ? -95 : -106,
          duration: 3.1,
          ease: "sine.inOut",
          transformOrigin: "0% 50%",
        },
        "doors",
      )
      .to(
        rightDoor,
        {
          rotationY: isMobile ? 95 : 106,
          duration: 3.1,
          ease: "sine.inOut",
          transformOrigin: "100% 50%",
        },
        "doors",
      );

    if (gateGlow) {
      tl.fromTo(
        gateGlow,
        { autoAlpha: 0, scale: 0.72 },
        { autoAlpha: 1, scale: 1.15, duration: 2.0, ease: "sine.out" },
        "doors+=0.35",
      );
    }

    // Phase 5 & 6: Camera zooms straight through the open palace doorway, then fades into the invitation
    tl.call(
      () => {
        setGateState("REVEALING");
        if (!heroTriggeredRef.current) {
          heroTriggeredRef.current = true;
          onOpened(true);
        }
      },
      undefined,
      "doors+=1.4",
    );

    if (shellRef.current) {
      tl.to(
        shellRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 2.1,
          ease: "power2.out",
          clearProps: "transform,opacity",
        },
        "doors+=1.4",
      );
    }

    tl.to(
      gate,
      {
        scale: isMobile ? 1.95 : 2.25,
        y: isMobile ? -12 : -18,
        duration: 2.0,
        ease: "power2.inOut",
        transformOrigin: "50% 52%",
      },
      "doors+=1.0",
    )
      .to(
        gate,
        {
          autoAlpha: 0,
          duration: 1.05,
          ease: "power2.inOut",
        },
        "doors+=2.05",
      )
      .to(
        overlay,
        {
          autoAlpha: 0,
          duration: 1.1,
          ease: "power2.inOut",
          pointerEvents: "none",
        },
        "doors+=2.2",
      );
  }, [gateState, onUserInteract, onMusicStart, shouldReduceMotion, finishImmediately, shellRef, onOpened]);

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
