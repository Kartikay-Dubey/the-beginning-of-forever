import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionSettings } from "@/config/motion";

gsap.registerPlugin(ScrollTrigger);

function prepareSvgDraw(paths: NodeListOf<SVGPathElement>) {
  const ready: SVGPathElement[] = [];
  paths.forEach((path) => {
    try {
      const length = path.getTotalLength();
      if (length > 0) {
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        ready.push(path);
      }
    } catch {
      // Ignore non-rendered SVG paths.
    }
  });
  return ready;
}

export function playHeroReveal(scope: HTMLElement | null) {
  if (!scope) return;
  const ctx = gsap.context(() => {
    const heroItems = scope.querySelectorAll(".hero-copy > *");
    const ceremonyRules = scope.querySelectorAll(".event-kind-rule");
    const archPaths = prepareSvgDraw(scope.querySelectorAll(".hero-arch-frame path"));
    const heroSprigPaths = prepareSvgDraw(scope.querySelectorAll(".hero-sprig path"));
    const cornerPaths = prepareSvgDraw(scope.querySelectorAll(".hero-corner path"));
    const garlands = scope.querySelectorAll(".hero-garland");
    const lanterns = scope.querySelectorAll(".hero-lantern");
    const petals = scope.querySelectorAll(".falling-petal");
    const illustrationFrame = scope.querySelector(".hero-illustration-frame");
    const illustrationImg = scope.querySelector(".hero-illustration-img");
    const caption = scope.querySelector(".arch-caption");

    const tl = gsap.timeline({ defaults: { ease: motionSettings.revealEase } });

    if (garlands.length) {
      tl.fromTo(
        garlands,
        { scaleY: 0, autoAlpha: 0, transformOrigin: "50% 0%" },
        {
          scaleY: 1,
          autoAlpha: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "opacity,visibility",
        },
        0.15,
      );
      garlands.forEach((el, idx) => {
        gsap.to(el, {
          rotate: idx % 2 === 0 ? 1.4 : -1.4,
          transformOrigin: "50% 0%",
          duration: 5.2 + idx * 0.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1 + idx * 0.3,
        });
      });
    }

    if (lanterns.length) {
      tl.fromTo(
        lanterns,
        { y: -12, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power2.out",
          clearProps: "opacity,visibility",
        },
        0.4,
      );
      lanterns.forEach((el, idx) => {
        gsap.to(el, {
          rotate: idx === 0 ? 1.8 : -1.8,
          transformOrigin: "50% 0%",
          duration: 6 + idx * 0.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.2 + idx * 0.4,
        });
      });
    }

    if (cornerPaths.length) {
      tl.to(
        cornerPaths,
        {
          strokeDashoffset: 0,
          duration: 0.95,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "strokeDasharray,strokeDashoffset",
        },
        0.2,
      );
    }

    if (petals.length) {
      petals.forEach((petal, i) => {
        const dur = 12 + (i % 3) * 2.5;
        gsap.fromTo(
          petal,
          { y: -24, x: 0, rotate: -15 + i * 12, autoAlpha: 0 },
          {
            y: 440,
            x: (i % 2 === 0 ? 1 : -1) * (24 + i * 6),
            rotate: 65 + i * 20,
            keyframes: [
              { autoAlpha: 0.42, duration: dur * 0.2 },
              { autoAlpha: 0.35, duration: dur * 0.6 },
              { autoAlpha: 0, duration: dur * 0.2 },
            ],
            duration: dur,
            repeat: -1,
            ease: "none",
            delay: 0.8 + i * 2.1,
          },
        );
      });
    }

    tl.fromTo(
      heroItems,
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.05,
        stagger: 0.14,
        ease: "power2.out",
        clearProps: "transform,opacity,visibility",
      },
      0,
    );

    if (ceremonyRules.length) {
      tl.fromTo(
        ceremonyRules,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          transformOrigin: "left center",
          ease: "power2.out",
          clearProps: "transform",
        },
        0.55,
      );
    }

    if (archPaths.length) {
      tl.to(
        archPaths,
        {
          strokeDashoffset: 0,
          duration: 1.6,
          stagger: 0.08,
          ease: "power2.inOut",
          clearProps: "strokeDasharray,strokeDashoffset",
        },
        0.25,
      );
    }

    if (heroSprigPaths.length) {
      tl.to(
        heroSprigPaths,
        {
          strokeDashoffset: 0,
          duration: 1.3,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "strokeDasharray,strokeDashoffset",
        },
        0.6,
      );
    }

    if (illustrationFrame) {
      tl.fromTo(
        illustrationFrame,
        { clipPath: "inset(100% 0% 0% 0%)", autoAlpha: 0.25 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          autoAlpha: 1,
          duration: 1.55,
          ease: "power2.inOut",
          clearProps: "clipPath,opacity,visibility",
        },
        0.35,
      );
    }

    if (illustrationImg) {
      tl.fromTo(
        illustrationImg,
        { scale: 1.1 },
        {
          scale: 1,
          duration: 2.0,
          ease: "power2.out",
          clearProps: "transform",
        },
        0.35,
      );
    }

    if (caption) {
      tl.fromTo(
        caption,
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          clearProps: "transform,opacity,visibility",
        },
        1.1,
      );
    }
  }, scope);

  return ctx;
}

export function setupHeroParallax(heroArt: HTMLElement | null) {
  if (!heroArt || typeof window === "undefined") return;
  if (!window.matchMedia("(pointer: fine) and (min-width: 901px)").matches) return;

  const arch = heroArt.querySelector<HTMLElement>(".hero-arch-frame");
  const sprigs = heroArt.querySelectorAll<HTMLElement>(".hero-sprig");
  if (!arch) return;

  const archX = gsap.quickTo(arch, "x", { duration: 0.7, ease: "power3.out" });
  const archY = gsap.quickTo(arch, "y", { duration: 0.7, ease: "power3.out" });
  const sprigTweens = Array.from(sprigs).map((el) => ({
    x: gsap.quickTo(el, "x", { duration: 0.85, ease: "power3.out" }),
    y: gsap.quickTo(el, "y", { duration: 0.85, ease: "power3.out" }),
  }));

  const onMove = (e: PointerEvent) => {
    const rect = heroArt.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    archX(nx * 10);
    archY(ny * 8);
    sprigTweens.forEach((t, i) => {
      const dir = i === 0 ? -1 : 1;
      t.x(nx * 14 * dir);
      t.y(ny * 10);
    });
  };

  const onLeave = () => {
    archX(0);
    archY(0);
    sprigTweens.forEach((t) => {
      t.x(0);
      t.y(0);
    });
  };

  heroArt.addEventListener("pointermove", onMove);
  heroArt.addEventListener("pointerleave", onLeave);

  return () => {
    heroArt.removeEventListener("pointermove", onMove);
    heroArt.removeEventListener("pointerleave", onLeave);
  };
}

export function setupGateParallax(overlay: HTMLElement | null) {
  if (!overlay || typeof window === "undefined") return;
  if (!window.matchMedia("(pointer: fine) and (min-width: 901px)").matches) return;

  const gate = overlay.querySelector<HTMLElement>(".royal-gate");
  const garlands = overlay.querySelector<HTMLElement>(".gate-stage-garlands");
  const lamps = overlay.querySelectorAll<HTMLElement>(".gate-stage-flank");
  if (!gate) return;

  const diyaFlicker = gsap.to(overlay.querySelectorAll(".gate-diya-lamp circle[fill*='diya-aura']"), {
    scale: 1.14,
    opacity: 0.85,
    transformOrigin: "50% 50%",
    duration: 2.4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  const gateX = gsap.quickTo(gate, "x", { duration: 0.75, ease: "power3.out" });
  const gateY = gsap.quickTo(gate, "y", { duration: 0.75, ease: "power3.out" });
  const garX = garlands ? gsap.quickTo(garlands, "x", { duration: 0.85, ease: "power3.out" }) : null;
  const garY = garlands ? gsap.quickTo(garlands, "y", { duration: 0.85, ease: "power3.out" }) : null;
  const lampTweens = Array.from(lamps).map((el) => ({
    x: gsap.quickTo(el, "x", { duration: 0.65, ease: "power3.out" }),
    y: gsap.quickTo(el, "y", { duration: 0.65, ease: "power3.out" }),
  }));

  const onMove = (e: PointerEvent) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    gateX(nx * -8);
    gateY(ny * -6);
    garX?.(nx * 12);
    garY?.(ny * 8);
    lampTweens.forEach((t) => {
      t.x(nx * 20);
      t.y(ny * 12);
    });
  };

  const onLeave = () => {
    gateX(0);
    gateY(0);
    garX?.(0);
    garY?.(0);
    lampTweens.forEach((t) => {
      t.x(0);
      t.y(0);
    });
  };

  overlay.addEventListener("pointermove", onMove);
  overlay.addEventListener("pointerleave", onLeave);

  return () => {
    diyaFlicker.kill();
    overlay.removeEventListener("pointermove", onMove);
    overlay.removeEventListener("pointerleave", onLeave);
  };
}

export function setupScrollScenes(scope: HTMLElement | null) {
  if (!scope) return;

  const ctx = gsap.context(() => {
    // Scroll-drawn ornamental border outside the couple illustration
    const photoBorderPaths = prepareSvgDraw(scope.querySelectorAll(".hero-photo-border path"));
    const heroPortraitWrap = scope.querySelector(".hero-portrait-wrap");
    if (photoBorderPaths.length && heroPortraitWrap) {
      gsap.to(photoBorderPaths, {
        strokeDashoffset: 0,
        ease: "none",
        stagger: 0.14,
        scrollTrigger: {
          trigger: heroPortraitWrap,
          start: "top 95%",
          end: "bottom 55%",
          scrub: 1.2,
        },
      });
    }

    // Section transition ornaments (lotus & vine line-draw)
    scope.querySelectorAll(".section-ornament").forEach((ornament) => {
      const paths = prepareSvgDraw(ornament.querySelectorAll("path"));
      if (paths.length) {
        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 0.9,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "strokeDasharray,strokeDashoffset",
          scrollTrigger: {
            trigger: ornament,
            start: "top 86%",
            once: true,
          },
        });
      }
    });

    // Scene 03: Invitation Message
    const messageSection = scope.querySelector("#invitation");
    if (messageSection) {
      const dividerPaths = prepareSvgDraw(messageSection.querySelectorAll(".divider svg path"));
      const msgFloral = messageSection.querySelector(".message-floral");
      const bgArchPaths = prepareSvgDraw(messageSection.querySelectorAll(".invitation-bg-arch path"));
      const msgCornerPaths = prepareSvgDraw(messageSection.querySelectorAll(".invitation-corner path"));
      if (msgFloral) {
        gsap.set(msgFloral, { autoAlpha: 0, scale: 0.84, y: 18, rotate: -6 });
      }
      const msgTl = gsap.timeline({
        scrollTrigger: {
          trigger: messageSection,
          start: "top 78%",
          once: true,
        },
        defaults: { ease: motionSettings.revealEase },
      });

      msgTl
        .fromTo(
          messageSection.querySelectorAll(".message-mark > span, .message-copy > *:not(.divider)"),
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.12,
            clearProps: "transform,opacity,visibility",
          },
          0,
        )
        .fromTo(
          messageSection.querySelectorAll(".divider span"),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.8, transformOrigin: "center", clearProps: "transform" },
          0.3,
        );

      if (msgFloral) {
        msgTl.to(
          msgFloral,
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            rotate: 0,
            duration: 1.25,
            ease: "power2.out",
            onComplete: () => {
              gsap.to(msgFloral, {
                rotate: 2.2,
                y: -3,
                duration: 4.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
              });
            },
          },
          0.25,
        );
      }

      if (bgArchPaths.length) {
        msgTl.to(
          bgArchPaths,
          { strokeDashoffset: 0, duration: 1.8, stagger: 0.06, ease: "power2.inOut", clearProps: "strokeDasharray,strokeDashoffset" },
          0.1,
        );
      }
      if (msgCornerPaths.length) {
        msgTl.to(
          msgCornerPaths,
          { strokeDashoffset: 0, duration: 1.1, stagger: 0.04, clearProps: "strokeDasharray,strokeDashoffset" },
          0.25,
        );
      }
      if (dividerPaths.length) {
        msgTl.to(
          dividerPaths,
          { strokeDashoffset: 0, duration: 0.85, clearProps: "strokeDasharray,strokeDashoffset" },
          0.3,
        );
      }
    }

    // Scene 04: Event Details
    const detailsSection = scope.querySelector("#details");
    if (detailsSection) {
      const detailArchPaths = prepareSvgDraw(detailsSection.querySelectorAll(".details-engraving .ornamental-arch path"));
      const detailSprigPaths = prepareSvgDraw(detailsSection.querySelectorAll(".details-engraving .engraving-sprig path"));
      const detailsTl = gsap.timeline({
        scrollTrigger: {
          trigger: detailsSection,
          start: "top 76%",
          once: true,
        },
        defaults: { ease: motionSettings.revealEase },
      });

      detailsTl
        .fromTo(
          detailsSection.querySelectorAll(".details-heading > *"),
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.68,
            stagger: 0.09,
            clearProps: "transform,opacity,visibility",
          },
          0,
        )
        .fromTo(
          detailsSection.querySelectorAll(".engraving-center > *"),
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            clearProps: "transform,opacity,visibility",
          },
          0.22,
        )
        .fromTo(
          detailsSection.querySelectorAll(".event-fact, .event-address, .details-actions, .detail-note"),
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            clearProps: "transform,opacity,visibility",
          },
          0.25,
        );

      if (detailArchPaths.length) {
        detailsTl.to(
          detailArchPaths,
          {
            strokeDashoffset: 0,
            duration: 1.1,
            stagger: 0.05,
            ease: "power2.inOut",
            clearProps: "strokeDasharray,strokeDashoffset",
          },
          0.1,
        );
      }
      if (detailSprigPaths.length) {
        detailsTl.to(
          detailSprigPaths,
          {
            strokeDashoffset: 0,
            duration: 0.85,
            stagger: 0.04,
            clearProps: "strokeDasharray,strokeDashoffset",
          },
          0.35,
        );
      }

      detailsSection.querySelectorAll(".details-lantern").forEach((lantern, idx) => {
        gsap.to(lantern, {
          rotate: idx === 0 ? 1.6 : -1.6,
          transformOrigin: "50% 0%",
          duration: 5.8 + idx * 0.7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      const detailsEngraving = detailsSection.querySelector(".details-engraving");
      if (detailsEngraving) {
        gsap.fromTo(
          detailsEngraving,
          { y: 12 },
          {
            y: -12,
            ease: "none",
            scrollTrigger: {
              trigger: detailsSection,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
      }
    }

    // Scene 06: Closing
    const closingSection = scope.querySelector(".closing-section");
    if (closingSection) {
      const closingFlorals = closingSection.querySelectorAll(".closing-floral");
      if (closingFlorals.length) {
        gsap.set(closingFlorals, { autoAlpha: 0, scale: 0.86, y: 18 });
      }
      const closingTl = gsap.timeline({
        scrollTrigger: {
          trigger: closingSection,
          start: "top 84%",
          once: true,
        },
        defaults: { ease: motionSettings.revealEase },
      });

      closingTl
        .fromTo(
          closingSection.querySelectorAll(".section-overline, .closing-en, .closing-hi, .closing-names, .closing-date"),
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            clearProps: "transform,opacity,visibility",
          },
          0,
        )
        .fromTo(
          closingSection.querySelectorAll(".closing-rule i"),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.75, transformOrigin: "center", clearProps: "transform" },
          0.25,
        );

      if (closingFlorals.length) {
        closingTl.to(
          closingFlorals,
          {
            autoAlpha: 0.82,
            scale: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "power2.out",
          },
          0.2,
        );
      }

      const closingOrnament = closingSection.querySelector(".closing-ornament");
      if (closingOrnament) {
        gsap.fromTo(
          closingOrnament,
          { y: 10 },
          {
            y: -10,
            ease: "none",
            scrollTrigger: {
              trigger: closingSection,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
      }
    }
  }, scope);

  return ctx;
}
