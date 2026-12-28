import { forwardRef } from "react";

interface GatePanelProps {
  side: "left" | "right";
}

export const GatePanel = forwardRef<HTMLDivElement, GatePanelProps>(function GatePanel(
  { side },
  ref,
) {
  const isLeft = side === "left";
  const hingeX = isLeft ? 0 : 202;
  const kundaX = isLeft ? 176 : 34;

  return (
    <div
      ref={ref}
      className={`gate-panel gate-panel--${side}`}
      aria-hidden="true"
    >
      <svg
        className="gate-panel-svg"
        viewBox="0 0 210 420"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={`wood-${side}`} x1={isLeft ? "0" : "1"} y1="0" x2={isLeft ? "1" : "0"} y2="1">
            <stop offset="0%" stopColor="#efe3d0" />
            <stop offset="55%" stopColor="#e4d4bc" />
            <stop offset="100%" stopColor="#d8c4a6" />
          </linearGradient>
          <linearGradient id={`recess-${side}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8dac5" />
            <stop offset="100%" stopColor="#f5ede0" />
          </linearGradient>
        </defs>

        {/* Carved heritage wood / sandstone door slab */}
        <rect x="1" y="1" width="208" height="418" fill={`url(#wood-${side})`} stroke="#a87f3e" strokeWidth="1.4" />
        {/* Subtle raised stile bevel highlight & inner shadow */}
        <rect x="6" y="6" width="198" height="408" stroke="#faf4e8" strokeOpacity=".65" strokeWidth=".8" />
        <rect x="13" y="13" width="184" height="394" stroke="#9e7738" strokeOpacity=".75" strokeWidth=".9" />

        {/* TIER 1: Upper Jharokha Jaali Lattice Window */}
        <path
          d="M24 144V62c0-18 14-28 28-32 14-12 34-14 53-14s39 2 53 14c14 4 28 14 28 32v82H24Z"
          fill={`url(#recess-${side})`}
          stroke="#9e7738"
          strokeWidth="1.05"
        />
        <path
          d="M32 137V66c0-14 12-22 24-25 12-10 30-12 49-12s37 2 49 12c12 3 24 11 24 25v71H32Z"
          stroke="#c19a58"
          strokeWidth=".7"
        />
        {/* Intricate octagonal/star jaali screen */}
        <g stroke="#b8904d" strokeWidth=".6" strokeOpacity=".8">
          <path d="M105 34l38 42-38 42-38-42 38-42Z" />
          <path d="M78 49h54v54H78z" />
          <path d="M105 34v84M67 76h76M44 62h122M44 92h122M44 118h122" strokeOpacity=".55" />
          <path d="M56 50l98 68M154 50l-98 68" strokeOpacity=".45" />
        </g>
        <circle cx="105" cy="76" r="7" fill="#f7efe2" stroke="#9e7738" strokeWidth=".8" />
        <circle cx="105" cy="76" r="2.5" fill="var(--red)" fillOpacity=".8" />

        {/* TIER 2: Central Mughal Scalloped Floral Medallion */}
        <rect x="24" y="156" width="162" height="136" fill={`url(#recess-${side})`} stroke="#9e7738" strokeWidth="1.05" />
        <rect x="31" y="163" width="148" height="122" stroke="#c19a58" strokeWidth=".65" strokeOpacity=".85" />
        {/* Corner arabesque brackets */}
        <path
          d="M31 181c10 0 18-8 18-18M179 181c-10 0-18-8-18-18M31 267c10 0 18 8 18 18M179 267c-10 0-18 8-18 18"
          stroke="#a87f3e"
          strokeWidth=".75"
        />
        {/* Scalloped cartouche & 12-petal lotus rosette */}
        <circle cx="105" cy="224" r="44" stroke="#b8904d" strokeWidth=".75" strokeDasharray="3 2" />
        <circle cx="105" cy="224" r="36" fill="#f8f2e6" stroke="#9e7738" strokeWidth=".85" />
        <g stroke="#a87f3e" strokeWidth=".75">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <path
              key={deg}
              d="M105 224c-5-11-5-22 0-30 5 8 5 19 0 30Z"
              fill="#c19a58"
              fillOpacity={deg % 60 === 0 ? ".22" : ".1"}
              transform={`rotate(${deg} 105 224)`}
            />
          ))}
        </g>
        <circle cx="105" cy="224" r="10" fill="#efe3cf" stroke="#9e7738" strokeWidth=".85" />
        <circle cx="105" cy="224" r="4" fill="var(--red)" fillOpacity=".85" />

        {/* TIER 3: Lower Carved Ala Niche with Floral Guldasta */}
        <rect x="24" y="304" width="162" height="92" fill={`url(#recess-${side})`} stroke="#9e7738" strokeWidth="1.05" />
        <path
          d="M42 388v-48c0-14 28-24 63-24s63 10 63 24v48H42Z"
          fill="#f8f2e6"
          stroke="#b8904d"
          strokeWidth=".8"
        />
        {/* Sculpted guldasta (floral vase & buds) relief */}
        <path
          d="M97 382h16l-3-14h-10l-3 14Zm8-14v-30M105 358c-10-4-16-11-16-18 8 2 13 8 16 18Zm0 0c10-4 16-11 16-18-8 2-13 8-16 18Zm0-16c-5-8-5-15 0-20 5 5 5 12 0 20Z"
          stroke="#9e7738"
          strokeWidth=".8"
          fill="#c19a58"
          fillOpacity=".18"
        />
        <circle cx="105" cy="336" r="2.2" fill="var(--red)" fillOpacity=".8" />

        {/* Brass decorative stud rails */}
        {[36, 70, 105, 140, 174].map((x) => (
          <g key={x} fill="#c19a58">
            <circle cx={x} cy="150" r="2" />
            <circle cx={x} cy="298" r="2" />
            <circle cx={x} cy="404" r="2" />
          </g>
        ))}

        {/* Traditional 3-strap ornate brass hinges on outer edge */}
        {[58, 210, 356].map((y) => (
          <g key={y}>
            <rect x={hingeX} y={y - 7} width="8" height="14" rx="1.5" fill="#c19a58" stroke="#8c672c" strokeWidth=".7" />
            <circle cx={hingeX + 4} cy={y} r="1.6" fill="#6f4f1d" />
          </g>
        ))}

        {/* Traditional brass lotus-backplate kunda ring knocker near center seam */}
        <g transform={`translate(${kundaX}, 224)`}>
          <circle cx="0" cy="0" r="10.5" fill="#e5cf9e" stroke="#8c672c" strokeWidth="1" />
          <circle cx="0" cy="0" r="6" fill="none" stroke="#8c672c" strokeWidth=".65" strokeDasharray="2 1.5" />
          <circle cx="0" cy="14" r="11" stroke="#8c672c" strokeWidth="2.1" />
          <circle cx="0" cy="14" r="11" stroke="#e5cf9e" strokeWidth=".6" strokeOpacity=".6" />
          <circle cx="0" cy="0" r="2.8" fill="var(--red)" />
        </g>
      </svg>
    </div>
  );
});
