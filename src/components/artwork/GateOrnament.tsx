export function GateArchSurround({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`gate-arch-surround ${className}`}
      viewBox="0 0 480 490"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="haveli-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efe4d2" />
          <stop offset="100%" stopColor="#e1d1b8" />
        </linearGradient>
      </defs>

      {/* Outer sandstone-ivory architectural arch surround */}
      <path
        d="M14 484V164C14 70 114 12 240 12s226 58 226 152v320h-22V168c0-80-90-136-204-136S36 88 36 168v316H14Z"
        fill="url(#haveli-stone)"
        stroke="#b8904d"
        strokeWidth="1.2"
      />
      {/* Layered recessed arch moldings */}
      <path
        d="M20 484V166C20 76 118 18 240 18s220 58 220 148v318"
        stroke="#c19a58"
        strokeWidth=".7"
      />
      <path
        d="M36 484V170c0-80 90-136 204-136s204 56 204 136v314"
        stroke="#9e7738"
        strokeWidth=".9"
      />

      {/* Fluted haveli side pillars + capitals & plinths */}
      <g stroke="#b8904d" strokeWidth=".65" strokeOpacity=".75">
        <path d="M25 182v286M30 182v286M450 182v286M455 182v286" />
        <path d="M10 176h30v8H10zm430 0h30v8h-30z" fill="#e6d7bf" strokeWidth=".85" />
        <path d="M10 468h30v16H10zm430 0h30v16h-30z" fill="#e2d1b6" strokeWidth=".85" />
      </g>

      {/* Scalloped 9-cusp Mughal torana arch with trefoil tips */}
      <path
        d="M38 176c14-14 34-12 46 2 14-20 38-20 52-2 16-22 42-22 58-4 14-20 28-30 46-36 18 6 32 16 46 36 16-18 42-18 58 4 14-18 38-18 52 2 12-14 32-16 46-2"
        stroke="#a87f3e"
        strokeWidth="1.15"
        fill="#f6efe2"
        fillOpacity=".45"
      />
      <path
        d="M44 180c12-11 28-9 38 2 12-17 34-17 46-1 14-18 38-18 52-3 12-16 24-25 40-31 16 6 28 15 40 31 14-15 38-15 52 3 12-16 34-16 46 1 10-11 26-13 38-2"
        stroke="#c19a58"
        strokeWidth=".65"
      />
      {/* Delicate cusp drop buds */}
      {[84, 136, 194, 286, 344, 396].map((cx, i) => (
        <circle
          key={cx}
          cx={cx}
          cy={i === 2 || i === 3 ? 174 : i === 1 || i === 4 ? 177 : 180}
          r="2.1"
          fill="#c19a58"
        />
      ))}

      {/* Tiered apex kalash & lotus finial */}
      <path d="M240 2v32" stroke="#9e7738" strokeWidth="1.1" />
      <path
        d="M240 12c-8 6-8 16 0 22 8-6 8-16 0-22Z"
        fill="var(--red)"
        fillOpacity=".8"
        stroke="#9e7738"
        strokeWidth=".85"
      />
      <path d="M230 34h20l-4 5h-12l-4-5Z" fill="#d5b879" stroke="#9e7738" strokeWidth=".75" />

      {/* Engraved Mughal floral spandrel vines & 8-petal rosettes */}
      <g stroke="#a87f3e" strokeWidth=".75" strokeOpacity=".85">
        {/* Left spandrel */}
        <path d="M36 122c18-6 32-20 40-38M44 92c10 0 18-6 22-14M58 112c8-2 15-8 18-16" />
        <circle cx="56" cy="64" r="9" fill="#f7f0e3" strokeWidth=".7" />
        <path d="M56 55v18M47 64h18M50 58l12 12M62 58L50 70" strokeWidth=".6" />
        <circle cx="56" cy="64" r="2.3" fill="var(--red)" fillOpacity=".75" stroke="none" />
        {/* Right spandrel */}
        <path d="M444 122c-18-6-32-20-40-38M436 92c-10 0-18-6-22-14M422 112c-8-2-15-8-18-16" />
        <circle cx="424" cy="64" r="9" fill="#f7f0e3" strokeWidth=".7" />
        <path d="M424 55v18M415 64h18M418 58l12 12M430 58l-12 12" strokeWidth=".6" />
        <circle cx="424" cy="64" r="2.3" fill="var(--red)" fillOpacity=".75" stroke="none" />
      </g>

      {/* Restrained climbing botanical vines on lower outer pillars */}
      <g stroke="var(--green)" strokeWidth=".75" strokeOpacity=".55">
        <path d="M6 462c-4-24 2-46 0-70-2-18 3-34 0-52" />
        <path d="M6 432c-7-4-9-10-4-15 4 4 6 9 4 15Zm0-42c6-4 8-10 3-15-4 4-5 9-3 15Zm0-38c-6-4-8-10-3-14 4 4 5 8 3 14Z" fill="var(--green)" fillOpacity=".15" />
        <path d="M474 462c4-24-2-46 0-70 2-18-3-34 0-52" />
        <path d="M474 432c7-4 9-10 4-15-4 4-6 9-4 15Zm0-42c-6-4-8-10-3-15 4 4 5 9 3 15Zm0-38c6-4 8-10 3-14-4 4-5 8-3 14Z" fill="var(--green)" fillOpacity=".15" />
      </g>

      {/* Threshold plinth */}
      <path d="M4 484h472M18 477h444" stroke="#9e7738" strokeWidth="1" />
    </svg>
  );
}
