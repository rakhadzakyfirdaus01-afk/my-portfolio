import { CSSProperties } from "react";

/**
 * Siluet Ikan Laut Hijau Pinus Dalam (Pure CSS GPU transform)
 */
function MinimalistFish({
  size = 48,
  accentColor = "#7ed4b8",
  swimSpeed = 0.8,
}: {
  size?: number;
  accentColor?: string;
  swimSpeed?: number;
}) {
  return (
    <div
      style={{
        width: size,
        height: (size * 26) / 58,
      }}
      className="relative select-none pointer-events-none"
    >
      <svg viewBox="0 0 62 28" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="fishBodyGrad" x1="100%" y1="50%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="#26473d" />
            <stop offset="45%" stopColor="#18312a" />
            <stop offset="100%" stopColor="#0d1c18" />
          </linearGradient>

          <linearGradient id="finGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.38" />
            <stop offset="100%" stopColor="#122621" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <g
          className="anim-fish-tail"
          style={{ "--swim-duration": `${swimSpeed}s` } as CSSProperties}
        >
          <path
            d="M 14 14 C 9 8, 2 5, 0 8 C 3 12, 5 14, 0 18 C 3 20, 9 19, 14 14 Z"
            fill="url(#finGrad)"
            stroke={accentColor}
            strokeWidth="0.6"
            strokeOpacity="0.5"
          />
          <path
            d="M 14 14 L 2 9 M 14 14 L 2 17"
            stroke={accentColor}
            strokeWidth="0.4"
            strokeOpacity="0.35"
            fill="none"
          />
        </g>

        <path
          d="M 32 8 C 26 4, 20 6, 18 9 C 24 9, 28 8.5, 32 8 Z"
          fill="url(#finGrad)"
          stroke={accentColor}
          strokeWidth="0.5"
          strokeOpacity="0.35"
        />
        <path
          d="M 38 18 C 33 22, 28 22, 26 19 C 30 18.5, 34 18, 38 18 Z"
          fill="url(#finGrad)"
          stroke={accentColor}
          strokeWidth="0.5"
          strokeOpacity="0.28"
        />

        <g>
          <path
            d="M 14 14 C 20 7, 36 6, 48 11 C 53 12.5, 58 14, 58 14 C 58 14, 53 16, 48 17.5 C 36 22, 20 21, 14 14 Z"
            fill="url(#fishBodyGrad)"
            stroke="#7ed4b8"
            strokeWidth="0.55"
            strokeOpacity="0.45"
          />
          <circle cx="51" cy="13" r="0.8" fill={accentColor} opacity="0.8" />
          <path
            d="M 24 12 C 32 10.5, 40 11, 46 13"
            stroke={accentColor}
            strokeWidth="0.4"
            strokeOpacity="0.28"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * Siluet Pari Manta Matte (Manta Ray Meluncur)
 */
function MinimalistManta({ size = 76 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: (size * 44) / 68,
      }}
      className="relative select-none pointer-events-none"
    >
      <svg viewBox="0 0 68 44" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="mantaGrad" x1="100%" y1="50%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="#1c3830" />
            <stop offset="60%" stopColor="#122721" />
            <stop offset="100%" stopColor="#0a1613" />
          </linearGradient>
        </defs>

        <path
          d="M 18 22 C 10 22, 2 24, 0 26"
          stroke="#7ed4b8"
          strokeWidth="0.75"
          strokeOpacity="0.45"
          fill="none"
        />

        <path
          d="M 64 22 C 54 12, 38 4, 28 2 C 30 14, 24 20, 18 22 C 24 24, 30 30, 28 42 C 38 40, 54 32, 64 22 Z"
          fill="url(#mantaGrad)"
          stroke="#7ed4b8"
          strokeWidth="0.7"
          strokeOpacity="0.38"
          className="anim-manta-wing"
        />
      </svg>
    </div>
  );
}

/**
 * Gelembung Udara Mikro Naik (Tanpa neon glow)
 */
function RisingBubbles() {
  const bubbles = [
    { id: 1, left: "8%", size: 6, duration: 15, delay: 0 },
    { id: 2, left: "22%", size: 5, duration: 18, delay: -4 },
    { id: 3, left: "38%", size: 7, duration: 16, delay: -9 },
    { id: 4, left: "58%", size: 6, duration: 17, delay: -2 },
    { id: 5, left: "76%", size: 8, duration: 19, delay: -7 },
    { id: 6, left: "90%", size: 5, duration: 16, delay: -11 },
  ];

  return (
    <div className="hidden sm:block absolute inset-0 pointer-events-none overflow-hidden">
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="anim-bubble-rise absolute rounded-full border border-[#7ed4b8]/25 bg-[#7ed4b8]/10"
          style={
            {
              left: b.left,
              bottom: "-20px",
              width: b.size,
              height: b.size,
              "--bubble-duration": `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/**
 * Alam Samudra Hijau Pinus Gelap (Matte Deep Pine-Sea Atmosphere)
 */
export default function OceanAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-75"
    >
      <RisingBubbles />

      <div
        className="anim-fish-ltr absolute top-[18%] left-0"
        style={{ "--fish-duration": "26s" } as CSSProperties}
      >
        <MinimalistFish size={48} accentColor="#7ed4b8" swimSpeed={0.75} />
      </div>

      <div
        className="anim-fish-ltr absolute top-[24%] left-0"
        style={{ "--fish-duration": "28s", animationDelay: "-4s" } as CSSProperties}
      >
        <MinimalistFish size={40} accentColor="#95d8c2" swimSpeed={0.7} />
      </div>

      <div
        className="hidden sm:block anim-fish-ltr absolute top-[62%] left-0 opacity-75"
        style={{ "--fish-duration": "32s", animationDelay: "-10s" } as CSSProperties}
      >
        <MinimalistFish size={42} accentColor="#6bbda3" swimSpeed={0.8} />
      </div>

      <div
        className="hidden sm:block anim-fish-rtl absolute top-[78%] left-0 opacity-75"
        style={{ "--fish-duration": "34s", animationDelay: "-14s" } as CSSProperties}
      >
        <div style={{ transform: "scaleX(-1)" }}>
          <MinimalistFish size={44} accentColor="#7ed4b8" swimSpeed={0.85} />
        </div>
      </div>

      <div
        className="hidden sm:block anim-fish-ltr absolute top-[88%] left-0 opacity-50"
        style={{ "--fish-duration": "42s", animationDelay: "-18s" } as CSSProperties}
      >
        <MinimalistManta size={76} />
      </div>
    </div>
  );
}
