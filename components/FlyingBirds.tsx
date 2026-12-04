"use client";

import { useState, useEffect, useCallback, CSSProperties } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Pure Minimalist Swallow Silhouette (Siluet Burung Walet Anggun)
 * - Kedua sayap simetris mengepak lewat CSS GPU transform (scaleY) tanpa SVG path morphing JS
 * - Ringan di CPU & GPU sehingga scrolling selalu mulus
 */
function MinimalistSwallow({
  size = 46,
  flapSpeed = 0.52,
  direction = "right",
}: {
  size?: number;
  flapSpeed?: number;
  direction?: "left" | "right";
}) {
  return (
    <div
      style={{
        width: size,
        height: (size * 52) / 90,
        transform: direction === "left" ? "scaleX(-1)" : "none",
      }}
      className="relative select-none pointer-events-none"
    >
      <svg viewBox="0 0 90 52" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="swallowGradSymmetric" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="45%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        {/* 1. SEPASANG SAYAP AERODINAMIS (GPU scaleY flap sekitar garis badan y=27) */}
        <g
          className="anim-swallow-flap"
          style={{ "--flap-duration": `${flapSpeed}s` } as CSSProperties}
        >
          <path
            d="M 10 5 Q 28 13, 45 26 Q 62 13, 80 5 Q 64 19, 45 28 Q 26 19, 10 5 Z"
            fill="url(#swallowGradSymmetric)"
            stroke="#38bdf8"
            strokeWidth="0.8"
            strokeOpacity="0.85"
          />
        </g>

        {/* 2. EKOR BERCABANG WALET (SWALLOW FORKED TAIL) */}
        <path
          d="M 45 28 L 35 50 L 45 42 L 55 50 Z"
          fill="url(#swallowGradSymmetric)"
          stroke="#38bdf8"
          strokeWidth="0.7"
          strokeOpacity="0.75"
        />

        {/* 3. BADAN STREAMLINE & KEPALA */}
        <path
          d="M 45 9 C 41 12, 40 18, 41 28 C 42 35, 45 42, 45 42 C 45 42, 48 35, 49 28 C 50 18, 49 12, 45 9 Z"
          fill="url(#swallowGradSymmetric)"
          stroke="#38bdf8"
          strokeWidth="0.7"
          strokeOpacity="0.85"
        />

        {/* Paruh Minimalis Menghadap Depan */}
        <path d="M 44 9 L 45 5 L 46 9 Z" fill="#7dd3fc" />
      </svg>
    </div>
  );
}

/**
 * Burung Hinggap di Dahan (Perched Silhouette di Ranting Pojok)
 */
function MinimalistPerchedSwallow({
  onTakeoff,
}: {
  onTakeoff: () => void;
}) {
  return (
    <motion.div
      className="anim-perched-bob absolute top-[34%] right-[44%] w-[14%] aspect-[46/40] cursor-pointer group pointer-events-auto"
      onClick={onTakeoff}
      title="Klik untuk menerbangkan burung walet"
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.85, opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
    >
      <svg viewBox="0 0 46 40" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="perchedSwallowGrad" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="50%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        {/* Ekor Walet */}
        <path
          d="M 24 25 L 36 38 L 33 39 L 22 28 Z"
          fill="url(#perchedSwallowGrad)"
          stroke="#38bdf8"
          strokeWidth="0.6"
          strokeOpacity="0.7"
        />

        {/* Kaki mungil mencengkeram ranting */}
        <path
          d="M 16 28 L 15 32 M 19 28 L 18 32"
          stroke="#38bdf8"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Sayap tertutup rapi */}
        <path
          d="M 16 16 C 18 16, 26 21, 29 27 C 27 28, 22 27, 18 22 Z"
          fill="#334155"
          stroke="#38bdf8"
          strokeWidth="0.6"
          strokeOpacity="0.75"
        />

        {/* Badan & Kepala */}
        <path
          d="M 15 14 C 20 13, 25 16, 27 21 C 29 25, 27 29, 24 32 C 21 31, 18 28, 16 23 C 14 19, 14 16, 15 14 Z"
          fill="url(#perchedSwallowGrad)"
          stroke="#38bdf8"
          strokeWidth="0.7"
          strokeOpacity="0.8"
        />
        <path
          d="M 9 15 C 8 11, 11 8, 15 8 C 18 8, 20 10, 19 14 C 16 13, 12 13, 9 15 Z"
          fill="#475569"
          stroke="#7dd3fc"
          strokeWidth="0.5"
          strokeOpacity="0.8"
        />
        <path d="M 4 14 L 9 12.5 L 9 16 Z" fill="#7dd3fc" />
      </svg>
    </motion.div>
  );
}

/**
 * Ranting Pohon Pojok Kanan Atas (Zen Corner Branch)
 */
function MinimalistCornerBranch({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className="absolute top-0 right-0 pointer-events-none z-10 w-[160px] sm:w-[300px] aspect-[360/240] overflow-visible opacity-90">
      <div className="anim-branch-sway w-full h-full relative">
        <svg viewBox="0 0 360 240" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="zenBark" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="60%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>

            <linearGradient id="zenLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.5" />
              <stop offset="70%" stopColor="#0284c7" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>

          <path
            d="M 360 0 C 310 15, 250 42, 205 82 C 160 122, 135 152, 105 180"
            stroke="url(#zenBark)"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />

          <path
            d="M 205 82 C 170 92, 135 100, 85 106 C 132 107, 168 98, 198 87 Z"
            fill="url(#zenBark)"
            stroke="#38bdf8"
            strokeWidth="0.5"
            strokeOpacity="0.4"
          />

          <path
            d="M 270 28 C 235 22, 205 18, 165 14"
            stroke="url(#zenBark)"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 145 140 C 115 150, 75 160, 40 148"
            stroke="url(#zenBark)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />

          <g>
            <path
              d="M 170 14 C 160 7, 146 8, 138 16 C 148 19, 163 18, 170 14 Z"
              fill="url(#zenLeaf)"
              stroke="#7dd3fc"
              strokeWidth="0.5"
              strokeOpacity="0.5"
            />
            <path
              d="M 218 22 C 213 12, 202 10, 196 17 C 204 21, 213 22, 218 22 Z"
              fill="url(#zenLeaf)"
              stroke="#7dd3fc"
              strokeWidth="0.5"
              strokeOpacity="0.4"
            />
            <path
              d="M 85 106 C 75 100, 64 104, 58 113 C 69 115, 80 111, 85 106 Z"
              fill="url(#zenLeaf)"
              stroke="#38bdf8"
              strokeWidth="0.6"
              strokeOpacity="0.6"
            />
            <path
              d="M 142 96 C 137 87, 127 86, 122 93 C 130 96, 138 97, 142 96 Z"
              fill="url(#zenLeaf)"
              stroke="#7dd3fc"
              strokeWidth="0.5"
              strokeOpacity="0.4"
            />
            <path
              d="M 120 172 C 111 168, 100 173, 96 183 C 107 183, 116 178, 120 172 Z"
              fill="url(#zenLeaf)"
              stroke="#38bdf8"
              strokeWidth="0.5"
              strokeOpacity="0.5"
            />
            <path
              d="M 50 142 C 39 138, 28 145, 25 155 C 36 155, 46 150, 50 142 Z"
              fill="url(#zenLeaf)"
              stroke="#7dd3fc"
              strokeWidth="0.5"
              strokeOpacity="0.5"
            />
          </g>
        </svg>

        {children}
      </div>
    </div>
  );
}

/**
 * The Sky Swallows Atmosphere (Kawanan Burung Walet di Langit)
 * Berada di z-0 (background) agar teks dan tombol selalu 100% terbaca tajam.
 */
export default function FlyingBirds() {
  const [isResting, setIsResting] = useState(true);

  const triggerTakeoff = useCallback(() => {
    setIsResting(false);
  }, []);

  useEffect(() => {
    if (!isResting) return;

    const timer = setTimeout(() => {
      triggerTakeoff();
    }, 9000);

    return () => clearTimeout(timer);
  }, [isResting, triggerTakeoff]);

  const handleFlightComplete = useCallback(() => {
    setIsResting(true);
  }, []);

  return (
    <div className="absolute top-0 left-0 right-0 h-[100vh] pointer-events-none z-0 overflow-hidden">
      {/* 1. RANTING POHON & BURUNG BERTENGGER */}
      <MinimalistCornerBranch>
        <AnimatePresence>
          {isResting && <MinimalistPerchedSwallow onTakeoff={triggerTakeoff} />}
        </AnimatePresence>
      </MinimalistCornerBranch>

      {/* 2. BURUNG DAHAN SAAT LEPAS LANDAS (GPU transform only) */}
      <AnimatePresence>
        {!isResting && (
          <motion.div
            key="branch-swallow-flight"
            className="absolute top-[11vh] left-0"
            initial={{ x: "82vw", y: 0, opacity: 0 }}
            animate={{
              x: ["82vw", "55vw", "25vw", "-10vw"],
              y: [0, 36, 12, 40],
              opacity: [0, 1, 1, 0],
            }}
            transition={{ duration: 8, ease: "easeInOut" }}
            onAnimationComplete={handleFlightComplete}
          >
            <MinimalistSwallow size={44} flapSpeed={0.48} direction="left" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. KAWANAN BURUNG MELINTAS DI LANGIT (Desktop Only - Pure CSS GPU Animation) */}
      <div
        className="hidden sm:block anim-swallow-ltr absolute top-[13vh] left-0"
        style={{ "--fly-duration": "22s" } as CSSProperties}
      >
        <MinimalistSwallow size={38} flapSpeed={0.52} direction="right" />
      </div>

      <div
        className="hidden sm:block anim-swallow-ltr absolute top-[17vh] left-0"
        style={{ "--fly-duration": "24s", animationDelay: "-5s" } as CSSProperties}
      >
        <MinimalistSwallow size={32} flapSpeed={0.5} direction="right" />
      </div>

      <div
        className="hidden sm:block anim-swallow-ltr absolute top-[7vh] left-0 opacity-60"
        style={{ "--fly-duration": "29s", animationDelay: "-12s" } as CSSProperties}
      >
        <MinimalistSwallow size={24} flapSpeed={0.62} direction="right" />
      </div>

      <div
        className="hidden sm:block anim-swallow-rtl absolute top-[23vh] left-0 opacity-75"
        style={{ "--fly-duration": "26s", animationDelay: "-8s" } as CSSProperties}
      >
        <MinimalistSwallow size={30} flapSpeed={0.54} direction="left" />
      </div>
    </div>
  );
}
