"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { CalendarDays, Check, Copy, MapPin } from "lucide-react";
import { event, weekday } from "@/config/event";
import { motionSettings } from "@/config/motion";
import { downloadCalendarEvent } from "@/lib/calendar";
import {
  BrassLantern,
  DecorativeDivider,
  FloralSprig,
  JasmineGarland,
  MiniatureCorner,
  OrnamentalArch,
  SectionTransitionOrnament,
} from "@/components/artwork/Monogram";
import { GateOpeningIntro } from "@/components/invitation/GateOpeningIntro";
import { playHeroReveal, setupHeroParallax, setupScrollScenes } from "@/components/motion/InvitationMotion";

export function InvitationExperience() {
  const [copied, setCopied] = useState(false);
  const shellRef = useRef<HTMLDivElement>(null);
  const heroArtRef = useRef<HTMLDivElement>(null);
  const heroCtxRef = useRef<gsap.Context | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const audio = new Audio("/audio/invitation-theme.mp3");
    audio.loop = true;
    audio.volume = 0.45;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  const primeMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    audio.muted = true;
    void audio
      .play()
      .then(() => {
        audio.pause();
        audio.currentTime = 0;
        audio.muted = false;
      })
      .catch(() => {
        audio.muted = false;
      });
  }, []);

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    audio.muted = false;
    void audio.play().catch(() => {});
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const scrollCtx = setupScrollScenes(shellRef.current);
    const cleanupParallax = setupHeroParallax(heroArtRef.current);
    return () => {
      scrollCtx?.revert();
      cleanupParallax?.();
      heroCtxRef.current?.revert();
    };
  }, [shouldReduceMotion]);

  const handleGateOpened = useCallback((animateHero: boolean) => {
    document.getElementById("hero-title")?.focus();
    if (animateHero && !shouldReduceMotion) {
      heroCtxRef.current?.revert();
      heroCtxRef.current = playHeroReveal(shellRef.current) ?? null;
    }
  }, [shouldReduceMotion]);

  const copyAddress = async () => {
    if (event.venue.address.startsWith("[")) return;
    await navigator.clipboard.writeText(event.venue.address);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return <main className="invitation-experience">
    <div className="site-shell" ref={shellRef}>
      <MiniatureCorner className="shell-corner shell-corner--tl"/>
      <MiniatureCorner className="shell-corner shell-corner--tr"/>
      <MiniatureCorner className="shell-corner shell-corner--bl"/>
      <MiniatureCorner className="shell-corner shell-corner--br"/>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-grain" aria-hidden="true"/>
        <div className="hero-garlands" aria-hidden="true">
          <JasmineGarland className="hero-garland hero-garland--left-outer"/>
          <JasmineGarland className="hero-garland hero-garland--left-inner"/>
          <JasmineGarland className="hero-garland hero-garland--right-inner"/>
          <JasmineGarland className="hero-garland hero-garland--right-outer"/>
        </div>
        <div className="petal-field" aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => (
            <svg key={i} className={`falling-petal falling-petal--${i + 1}`} viewBox="0 0 18 24" fill="none">
              <path d="M9 1C4 6 2 13 6 19c2 3 4 4 3 4 4-2 8-8 6-15-1-3-3-5-6-7Z" fill="currentColor"/>
            </svg>
          ))}
        </div>
        <MiniatureCorner className="hero-corner hero-corner--tl"/>
        <MiniatureCorner className="hero-corner hero-corner--tr"/>
        <div className="hero-copy">
          <p className="auspicious" lang="hi">{event.copy.auspicious}</p>
          <p className="eyebrow">A promise, a beginning, a lifetime</p>
          <h1 id="hero-title" tabIndex={-1}>The Beginning<br/><em>of Forever</em></h1>
          <div className="hero-names">
            <span className="hero-name">{event.couple.groom}</span>
            <span className="hero-ampersand" aria-hidden="true">&amp;</span>
            <span className="hero-name">{event.couple.bride}</span>
          </div>
          <p className="event-kind">{event.type}</p>
          <p className="hero-date">{weekday}, {event.date.display}</p>
          <div className="hero-meta-strip">
            <div><span className="hero-meta-label">Time</span><strong>{event.venue.time}</strong></div>
            <div><span className="hero-meta-label">Venue</span><strong>{event.venue.name}, {event.venue.city}</strong></div>
          </div>
          <div className="hero-actions">
            <motion.button className="hero-rsvp-cta" type="button" onClick={downloadCalendarEvent} whileHover={shouldReduceMotion ? undefined : { y: -2 }} whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }} transition={motionSettings.uiTransition}><CalendarDays size={15}/> Save the date</motion.button>
            <motion.a className="hero-action-link" href={event.venue.mapUrl} target="_blank" rel="noopener noreferrer" whileHover={shouldReduceMotion ? undefined : { y: -1 }} whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }} transition={motionSettings.uiTransition}><MapPin size={15}/> Open location</motion.a>
          </div>
        </div>
        <div className="hero-art" ref={heroArtRef}>
          <OrnamentalArch className="hero-arch-frame"/>
          <BrassLantern className="hero-lantern hero-lantern--left"/>
          <BrassLantern className="hero-lantern hero-lantern--right"/>
          <FloralSprig className="hero-sprig hero-sprig--left"/>
          <FloralSprig className="hero-sprig hero-sprig--right"/>
          <div className="hero-portrait-wrap">
            <svg className="hero-photo-border" viewBox="0 0 340 500" fill="none" preserveAspectRatio="none" aria-hidden="true">
              <path className="photo-border-outer" d="M4 496V4h332v492H4Z" stroke="#9c352f" strokeWidth="1.6" strokeOpacity=".85"/>
              <path className="photo-border-inner" d="M10 490V10h320v480H10Z" stroke="#c19a58" strokeWidth="1.25"/>
              <path className="photo-border-corner" d="M4 28C18 28 28 18 28 4M336 28c-14 0-24-10-24-24M4 472c14 0 24 10 24 24M336 472c-14 0-24 10-24 24" stroke="#9c352f" strokeWidth="1.35"/>
            </svg>
            <div className="hero-illustration-frame">
              <Image
                src="/illustrations/ring-ceremony-illustration.jpg"
                alt="Illustrated engagement ceremony portrait of Kratarth and Shreya under an ornamental Mughal arch"
                fill
                priority
                sizes="(max-width: 640px) 84vw, (max-width: 1120px) 42vw, 440px"
                className="hero-illustration-img"
              />
            </div>
          </div>
          <div className="arch-caption" aria-hidden="true"><span>शुभ</span><i>✦</i><span>मंगल</span></div>
        </div>
      </section>

      <section className="invitation-section section-wrap" id="invitation">
        <OrnamentalArch className="invitation-bg-arch"/>
        <MiniatureCorner className="invitation-corner invitation-corner--bl"/>
        <MiniatureCorner className="invitation-corner invitation-corner--br"/>
        <SectionTransitionOrnament className="section-ornament--top"/>
        <div className="invitation-layout">
          <div className="message-mark">
            <span>To our</span>
            <span>dear ones</span>
            <Image
              src="/illustrations/mughal-floral-lotus.jpg"
              alt=""
              width={180}
              height={180}
              className="floral-illustration message-floral"
            />
          </div>
          <div className="message-copy">
            <p className="section-overline">A note from the families</p>
            <p className="invitation-en">{event.copy.invitationEn}</p>
            <DecorativeDivider/>
            <p className="invitation-hi" lang="hi">{event.copy.invitationHi}</p>
            <div className="message-signoff"><span>With love</span><span className="script-signature">Kratarth &amp; Shreya</span></div>
          </div>
        </div>
      </section>

      <section className="details-section" id="details">
        <div className="section-wrap details-wrap">
          <div className="details-heading"><p className="section-overline">Save the date</p><h2>A day to<br/><em>remember</em></h2><p>We look forward to celebrating this new beginning with you.</p></div>
          <div className="details-engraving" aria-hidden="true">
            <OrnamentalArch/>
            <BrassLantern className="details-lantern details-lantern--left"/>
            <BrassLantern className="details-lantern details-lantern--right"/>
            <div className="engraving-center"><span>{weekday}</span><strong>26</strong><i>February</i><span>2027</span></div>
            <FloralSprig className="engraving-sprig"/>
          </div>
          <div className="event-facts">
            <div className="event-fact event-fact--date"><span className="fact-label">The day</span><strong>{weekday}</strong><span>{event.date.display}</span></div>
            <div className="event-fact"><span className="fact-label">The hour</span><strong>{event.venue.time}</strong><span>Ceremony &amp; celebration</span></div>
            <div className="event-fact"><span className="fact-label">The place</span><strong>{event.venue.name}</strong><span>{event.venue.city}</span></div>
            <div className="event-address"><MapPin size={17} strokeWidth={1.5}/><span>{event.venue.address}</span></div>
          </div>
          <div className="details-actions">
            <motion.button className="outline-button" type="button" onClick={downloadCalendarEvent} whileHover={shouldReduceMotion ? undefined : { y: -1 }} whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }} transition={motionSettings.uiTransition}><CalendarDays size={17}/> Add to calendar</motion.button>
            <motion.button className="outline-button" type="button" onClick={copyAddress} whileHover={shouldReduceMotion ? undefined : { y: -1 }} whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }} transition={motionSettings.uiTransition}><Copy size={16}/>{copied ? "Address copied" : "Copy address"}{copied && <Check size={15}/>}</motion.button>
            <motion.a className="outline-button" href={event.venue.mapUrl} target="_blank" rel="noopener noreferrer" whileHover={shouldReduceMotion ? undefined : { y: -1 }} whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }} transition={motionSettings.uiTransition}><MapPin size={16}/> Open location</motion.a>
          </div>
          <p className="detail-note" id="location-note">We look forward to celebrating this joyous evening with you.</p>
        </div>
      </section>

      <footer className="closing-section">
        <div className="closing-ornament" aria-hidden="true">
          <Image src="/illustrations/mughal-floral-lotus.jpg" alt="" width={160} height={160} className="floral-illustration closing-floral closing-floral--left" />
          <Image src="/illustrations/mughal-floral-lotus.jpg" alt="" width={160} height={160} className="floral-illustration closing-floral closing-floral--right" />
        </div>
        <p className="section-overline">Until we celebrate together</p>
        <p className="closing-en">{event.copy.closingEn}</p>
        <p className="closing-hi" lang="hi">{event.copy.closingHi}</p>
        <div className="closing-rule"><i/><span>With love</span><i/></div>
        <p className="closing-names">Kratarth <i>&amp;</i> Shreya</p>
        <p className="closing-date">{event.date.display} · {event.type}</p>
      </footer>
    </div>

    <GateOpeningIntro shellRef={shellRef} onUserInteract={primeMusic} onMusicStart={startMusic} onOpened={handleGateOpened} />
  </main>;
}
