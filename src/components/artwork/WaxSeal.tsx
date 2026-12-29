import { forwardRef } from "react";

interface WaxSealProps {
  onActivate: () => void;
  disabled: boolean;
}

const ORGANIC_WAX_PATH =
  "M56 7c8 0 14 4 21 6 7 3 15 3 20 9 5 5 5 13 8 20 3 7 6 14 4 22-2 7-7 13-10 20-3 6-5 14-12 18-6 4-14 2-21 3-8 1-15 4-22 1-7-2-11-9-16-14-5-6-12-10-14-18-2-7 2-15 3-22 1-8-2-16 2-22 4-7 12-10 18-15 6-4 11-8 19-8Z";

export const WaxSeal = forwardRef<HTMLButtonElement, WaxSealProps>(function WaxSeal(
  { onActivate, disabled },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      className="palace-wax-seal"
      onClick={onActivate}
      disabled={disabled}
      aria-label="Tap wax seal to open royal palace gates"
    >
      <svg className="wax-seal-svg" viewBox="0 0 112 112" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="burgundy-wax" cx="36%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#b54139" />
            <stop offset="58%" stopColor="#8d2b25" />
            <stop offset="100%" stopColor="#611915" />
          </radialGradient>
          <clipPath id="wax-left-half">
            <rect x="0" y="0" width="56" height="112" />
          </clipPath>
          <clipPath id="wax-right-half">
            <rect x="56" y="0" width="56" height="112" />
          </clipPath>
        </defs>

        {/* Left separable organic wax half */}
        <g className="wax-seal-half wax-seal-half--left" clipPath="url(#wax-left-half)">
          <path d={ORGANIC_WAX_PATH} fill="url(#burgundy-wax)" stroke="#541511" strokeWidth="1.4" />
          <circle cx="56" cy="56" r="39" stroke="#d5b879" strokeWidth="1.1" strokeOpacity=".8" />
          <circle cx="56" cy="56" r="35" stroke="#d5b879" strokeWidth=".7" strokeDasharray="2.5 2.5" strokeOpacity=".65" />
          <circle cx="56" cy="56" r="31" stroke="#4d120f" strokeWidth=".8" strokeOpacity=".6" />
        </g>

        {/* Right separable organic wax half */}
        <g className="wax-seal-half wax-seal-half--right" clipPath="url(#wax-right-half)">
          <path d={ORGANIC_WAX_PATH} fill="url(#burgundy-wax)" stroke="#541511" strokeWidth="1.4" />
          <circle cx="56" cy="56" r="39" stroke="#d5b879" strokeWidth="1.1" strokeOpacity=".8" />
          <circle cx="56" cy="56" r="35" stroke="#d5b879" strokeWidth=".7" strokeDasharray="2.5 2.5" strokeOpacity=".65" />
          <circle cx="56" cy="56" r="31" stroke="#4d120f" strokeWidth=".8" strokeOpacity=".6" />
        </g>

        {/* Hairline crack revealed on press */}
        <path
          className="wax-seal-crack"
          d="M56 9l-3 18 5 16-4 17 4 17-2 26"
          stroke="#f6f0e5"
          strokeWidth="1.35"
          strokeOpacity=".88"
          strokeLinecap="round"
        />
      </svg>
      <span className="wax-seal-monogram" aria-hidden="true">
        K
        <svg className="wax-seal-heart" viewBox="0 0 16 15" fill="none" aria-hidden="true">
          <path
            d="M8 13.6C3.6 10.5 1.2 7.9 1.2 4.9 1.2 2.8 2.8 1.2 4.8 1.2c1.2 0 2.3.6 3.2 1.7.9-1.1 2-1.7 3.2-1.7 2 0 3.6 1.6 3.6 3.7 0 3-2.4 5.6-6.8 8.7Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
        S
      </span>
    </button>
  );
});
