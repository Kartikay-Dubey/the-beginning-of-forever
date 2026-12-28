export function Monogram({ compact = false }: { compact?: boolean }) {
  return <span className={`monogram${compact ? " monogram--compact" : ""}`} aria-label="Kratarth and Shreya">
    <span>K</span><i aria-hidden="true">×</i><span>S</span>
  </span>;
}

export function OrnamentalArch({ className = "" }: { className?: string }) {
  return <svg className={`ornamental-arch ${className}`} viewBox="0 0 500 620" fill="none" aria-hidden="true">
    {/* Outer architectural frame */}
    <path d="M31 617V282C31 145 124 31 250 31s219 114 219 251v335" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M52 617V286c0-124 83-224 198-224s198 100 198 224v331" stroke="currentColor" strokeWidth=".65"/>
    {/* Scalloped Mughal cusped inner arch */}
    <path
      d="M76 617V302c0-26 11-44 26-53-5-23 7-45 27-53 3-24 22-41 44-42 12-22 36-31 56-24 8-14 15-24 21-32 6 8 13 18 21 32 20-7 44 2 56 24 22 1 41 18 44 42 20 8 32 30 27 53 15 9 26 27 26 53v315"
      stroke="currentColor"
      strokeWidth=".8"
    />
    {/* Apex lotus finial & side rosettes */}
    <path d="M250 14v18M250 48v24M238 60h24M250 91v24M238 103h24M49 300h26M425 300h26" stroke="currentColor" strokeWidth=".9"/>
    <path d="M250 48c-8 7-8 17 0 24 8-7 8-17 0-24ZM250 91c-8 7-8 17 0 24 8-7 8-17 0-24Z" stroke="currentColor" strokeWidth=".8"/>
    <path d="M76 332c18-13 18-29 0-42-18 13-18 29 0 42Zm348 0c-18-13-18-29 0-42 18 13 18 29 0 42Z" stroke="currentColor" strokeWidth=".8"/>
    {/* Pillar base moldings */}
    <path d="M26 607h448M44 590h412M31 572h45M424 572h45" stroke="currentColor" strokeWidth=".55"/>
  </svg>;
}

export function FloralSprig({ className = "" }: { className?: string }) {
  return <svg className={`floral-sprig ${className}`} viewBox="0 0 150 210" fill="none" aria-hidden="true">
    <path d="M18 200C52 153 88 90 132 15" stroke="currentColor" strokeWidth="1.1"/>
    <path d="M43 161C26 143 17 141 9 145c3 12 13 21 34 21M62 129c-3-23 2-33 10-37 9 10 9 23-5 42M84 94c-17-8-23-16-21-25 12-2 22 4 28 20M103 62c3-19 10-26 19-25 4 10 0 20-15 31M32 179c16 3 25 1 32-7-8-8-18-9-32 0M111 47c-14-9-17-17-14-25 10 0 16 7 17 19" stroke="currentColor" strokeWidth=".9"/>
    <circle cx="132" cy="14" r="3" fill="currentColor"/>
  </svg>;
}

export function DecorativeDivider() {
  return <div className="divider" aria-hidden="true"><span/><svg viewBox="0 0 28 20" fill="none"><path d="M14 1c-5 4-5 14 0 18 5-4 5-14 0-18Z" stroke="currentColor"/><path d="M2 10h24M7 5l14 10M21 5 7 15" stroke="currentColor" strokeWidth=".7"/></svg><span/></div>;
}

export function JasmineGarland({ className = "" }: { className?: string }) {
  return <svg className={`jasmine-garland ${className}`} viewBox="0 0 48 176" fill="none" aria-hidden="true">
    <path d="M24 0v144" stroke="currentColor" strokeWidth=".85" strokeOpacity=".75"/>
    {[22, 46, 70, 94, 118].map((y, idx) => (
      <g key={y}>
        <path
          d={`M24 ${y}c-7-4-12-2-14 3 4 4 9 4 14-3Zm0 0c7-4 12-2 14 3-4 4-9 4-14-3Z`}
          fill="#f9f5ec"
          stroke="currentColor"
          strokeWidth=".75"
        />
        <circle cx="24" cy={y + 11} r={idx % 2 === 0 ? "2.1" : "1.6"} fill="#f9f5ec" stroke="currentColor" strokeWidth=".7"/>
      </g>
    ))}
    {/* Sindoor & gold tassel bud at tip */}
    <path d="M24 144c-4 6-4 13 0 18 4-5 4-12 0-18Z" fill="var(--red)" fillOpacity=".82" stroke="currentColor" strokeWidth=".75"/>
    <circle cx="24" cy="167" r="2.2" fill="currentColor"/>
  </svg>;
}

export function BrassLantern({ className = "" }: { className?: string }) {
  return <svg className={`brass-lantern ${className}`} viewBox="0 0 56 122" fill="none" aria-hidden="true">
    <path d="M28 0v22" stroke="currentColor" strokeWidth=".85"/>
    <circle cx="28" cy="25" r="2.5" stroke="currentColor" strokeWidth=".8"/>
    {/* Dome cap */}
    <path d="M16 42c2-9 7-14 12-14s10 5 12 14H16Z" stroke="currentColor" strokeWidth=".9" fill="rgba(193,154,88,.12)"/>
    <path d="M13 42h30" stroke="currentColor" strokeWidth="1"/>
    {/* Lantern body with soft warm glow & jaali diamond */}
    <path d="M15 42l3 40h20l3-40" stroke="currentColor" strokeWidth=".9" fill="rgba(245,220,162,.22)"/>
    <path d="M28 46l7 16-7 16-7-16 7-16Z" stroke="currentColor" strokeWidth=".7"/>
    <circle cx="28" cy="62" r="2.5" fill="currentColor" fillOpacity=".75"/>
    {/* Base & finial */}
    <path d="M16 82h24l-5 8H21l-5-8Z" stroke="currentColor" strokeWidth=".85" fill="rgba(193,154,88,.15)"/>
    <path d="M28 90v12" stroke="currentColor" strokeWidth=".85"/>
    <path d="M28 102c-2.5 4-2.5 8 0 11 2.5-3 2.5-7 0-11Z" stroke="currentColor" strokeWidth=".8" fill="currentColor" fillOpacity=".45"/>
  </svg>;
}

export function SectionTransitionOrnament({ className = "" }: { className?: string }) {
  return <div className={`section-ornament ${className}`} aria-hidden="true">
    <svg viewBox="0 0 360 36" fill="none">
      <path d="M12 18h128M220 18h128" stroke="currentColor" strokeWidth=".7" strokeOpacity=".65"/>
      <path d="M152 18c8-7 18-7 28 0-10 7-20 7-28 0Zm56 0c-8-7-18-7-28 0 10 7 20 7 28 0Z" stroke="currentColor" strokeWidth=".8"/>
      <path d="M180 5c-5 5-5 11 0 13 5-2 5-8 0-13Zm0 26c-5-5-5-11 0-13 5 2 5 8 0 13Z" stroke="currentColor" strokeWidth=".8"/>
      <circle cx="180" cy="18" r="2.2" fill="var(--red)" fillOpacity=".8"/>
      <circle cx="144" cy="18" r="1.5" fill="currentColor"/>
      <circle cx="216" cy="18" r="1.5" fill="currentColor"/>
    </svg>
  </div>;
}

export function MiniatureCorner({ className = "" }: { className?: string }) {
  return <svg className={`miniature-corner ${className}`} viewBox="0 0 84 84" fill="none" aria-hidden="true">
    <path d="M4 78V18C4 10 10 4 18 4h60" stroke="currentColor" strokeWidth=".85"/>
    <path d="M12 64V20c0-4 4-8 8-8h44" stroke="currentColor" strokeWidth=".55" strokeOpacity=".7"/>
    <path d="M22 22c-6 0-10-4-10-10 6 0 10 4 10 10Zm8-10c4 5 10 5 14 0m-32 32c5 4 5 10 0 14" stroke="currentColor" strokeWidth=".75"/>
    <circle cx="18" cy="18" r="2" fill="var(--red)" fillOpacity=".75"/>
  </svg>;
}

export function PalaceDiyaLamp({ className = "" }: { className?: string }) {
  return <svg className={`palace-diya-lamp ${className}`} viewBox="0 0 76 196" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="diya-aura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#f5d98e" stopOpacity=".65" />
        <stop offset="55%" stopColor="#e4b358" stopOpacity=".22" />
        <stop offset="100%" stopColor="#c19a58" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="brass-stem" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#a87f3e" />
        <stop offset="50%" stopColor="#e4c98e" />
        <stop offset="100%" stopColor="#9e7738" />
      </linearGradient>
    </defs>

    {/* Soft warm flame aura */}
    <circle cx="38" cy="30" r="26" fill="url(#diya-aura)" />

    {/* Glowing diya flame */}
    <path
      d="M38 14c-6 9-7 16-3 22 2 2 4 2 6 0 4-6 3-13-3-22Z"
      fill="#e8a738"
      stroke="#b87618"
      strokeWidth=".7"
    />
    <path d="M38 21c-2.5 4-3 8-1 11 1 1 2 1 3 0 2-3 1-7-2-11Z" fill="#fff3c4" />

    {/* Scalloped oil bowl & lotus rim */}
    <path
      d="M18 39c6 10 34 10 40 0l-5-4H23l-5 4Z"
      fill="url(#brass-stem)"
      stroke="#856125"
      strokeWidth=".9"
    />
    <path d="M16 37c4 2 10 2 14 0 5 2 11 2 16 0 4 2 10 2 14 0" stroke="#856125" strokeWidth=".85" />

    {/* Carved kalash nodes along fluted brass pillar */}
    <path d="M33 47h10l-2 12h-6l-2-12Z" fill="url(#brass-stem)" stroke="#856125" strokeWidth=".8" />
    <ellipse cx="38" cy="64" rx="9" ry="4.5" fill="url(#brass-stem)" stroke="#856125" strokeWidth=".8" />
    <path d="M34 69h8l-1.5 34h-5L34 69Z" fill="url(#brass-stem)" stroke="#856125" strokeWidth=".8" />
    <ellipse cx="38" cy="108" rx="10" ry="5" fill="url(#brass-stem)" stroke="#856125" strokeWidth=".8" />
    <circle cx="38" cy="108" r="2.3" fill="var(--red)" fillOpacity=".85" />
    <path d="M34 113h8l1 44h-10l1-44Z" fill="url(#brass-stem)" stroke="#856125" strokeWidth=".8" />

    {/* Tiered lotus pedestal base */}
    <path
      d="M20 172c4-10 10-15 18-15s14 5 18 15H20Z"
      fill="url(#brass-stem)"
      stroke="#856125"
      strokeWidth=".9"
    />
    <path d="M13 172h50l4 8H9l4-8Z" fill="url(#brass-stem)" stroke="#856125" strokeWidth=".9" />
    <path d="M6 180h64v6H6z" fill="#b8904d" stroke="#856125" strokeWidth=".85" />
  </svg>;
}
