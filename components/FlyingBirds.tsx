"use client";

import { useState, useEffect, useRef, useCallback, memo } from "react";

interface SwallowDomRefs {
  root: HTMLDivElement | null;
  bodyGroup: SVGGElement | null;
  nearWing: SVGPathElement | null;
  farWing: SVGPathElement | null;
  tail: SVGGElement | null;
}

interface FlockBirdState {
  id: string;
  mobileVisible: boolean;
  dir: 1 | -1;
  depth: number; // 0.45 (jauh) .. 1.0 (dekat)
  baseYRatio: number; // proporsi tinggi langit (0.06 .. 0.30)
  opacity: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseSpeed: number;
  pitchDeg: number;
  wingPhase: number;
  flapFreq: number; // Hz
  mode: "flap" | "glide";
  modeTimer: number;
  glideBlend: number; // 0 = full flap, 1 = full glide
  thermalPhase: number;
  thermalSpeed: number;
  thermalAmp: number;
}

type BranchFlightStage = "perched" | "flying_out" | "offscreen_wait" | "returning";

interface BranchBirdState {
  stage: BranchFlightStage;
  x: number;
  y: number;
  vx: number;
  vy: number;
  dir: 1 | -1;
  pitchDeg: number;
  wingPhase: number;
  flapFreq: number;
  glideBlend: number;
  brakeFlare: number;
  stageTime: number;
  opacity: number;
}

function clamp(val: number, min: number, max: number): number {
  return val < min ? min : val > max ? max : val;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Membangun kurva Bézier sayap walet 2-sendi (bahu -> pergelangan carpal -> ujung bulu primer sabit)
 * yang diproyeksikan secara 3D ke tampilan profil samping 3/4.
 * - alphaInner: sudut pangkal sayap (+1 = puncak angkat, -1 = puncak kepak ke bawah)
 * - alphaOuter: sudut ujung sayap dengan phase lag aeroelastis alami
 * - tuck: lipatan aerodinamis saat recovery upstroke (mengurangi hambatan angin)
 */
function buildWingPath(
  sxL: number,
  syL: number,
  sxT: number,
  syT: number,
  alphaInner: number,
  alphaOuter: number,
  tuck: number,
  scale: number
): string {
  const innerReachY = 17.5 * scale;
  const wy = syL - alphaInner * innerReachY;
  const wx =
    sxL -
    2.4 * scale +
    (1 - Math.abs(alphaInner)) * 4.4 * scale -
    tuck * 4.2 * scale;

  const outerReachY = 23.5 * scale * (1 - tuck * 0.34);
  const ty = wy - alphaOuter * outerReachY;
  const tx =
    wx -
    (26.5 - tuck * 7.2) * scale -
    Math.max(0, -alphaOuter) * 3.4 * scale;

  // Leading edge control points (lengkung tajam sabit khas burung walet)
  const cx1 = (sxL + wx) * 0.5 + 3.2 * scale;
  const cy1 = (syL + wy) * 0.5 - alphaInner * 2.4 * scale;

  const cx2 = wx - 8.8 * scale + (1 - Math.abs(alphaOuter)) * 2.8 * scale;
  const cy2 = (wy + ty) * 0.5 - alphaOuter * 3.8 * scale;

  // Trailing edge scalloped secondary feathers (transisi mulus tanpa pop saat melewati horizontal)
  const surfaceOffset = (Math.tanh(alphaInner * 3.0) * 2.8 + 0.6) * scale;
  const mx = (wx + sxT) * 0.5 - 7.4 * scale;
  const my = (wy + syT) * 0.5 + surfaceOffset;

  const cx3 = (tx + mx) * 0.5 + 4.2 * scale;
  const cy3 = (ty + my) * 0.5 + surfaceOffset * 0.45;

  const cx4 = (mx + sxT) * 0.5 - 1.5 * scale;
  const cy4 = (my + syT) * 0.5 + 0.6 * scale;

  return (
    `M ${sxL.toFixed(1)} ${syL.toFixed(1)} ` +
    `Q ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${wx.toFixed(1)} ${wy.toFixed(1)} ` +
    `Q ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)} ` +
    `Q ${cx3.toFixed(1)} ${cy3.toFixed(1)}, ${mx.toFixed(1)} ${my.toFixed(1)} ` +
    `Q ${cx4.toFixed(1)} ${cy4.toFixed(1)}, ${sxT.toFixed(1)} ${syT.toFixed(1)} Z`
  );
}

/**
 * Menghitung pose sayap, lift body bob, dan sudut ekor dari fase kepakan & blend meluncur.
 */
function applySwallowPose(
  dom: SwallowDomRefs,
  x: number,
  y: number,
  dir: 1 | -1,
  scale: number,
  pitchDeg: number,
  wingPhase: number,
  glideBlend: number,
  brakeFlare: number,
  opacity: number
) {
  if (!dom.root) return;

  // Wave kepakan asimetris: downstroke sedikit lebih cepat & bertenaga daripada upstroke
  const rawInner = Math.cos(wingPhase) - 0.16 * Math.sin(2 * wingPhase);
  // Phase lag ~0.82 rad pada ujung sayap primer (fleksibilitas bulu terhadap tekanan udara)
  const lagPhase = wingPhase - 0.82;
  const rawOuter = Math.cos(lagPhase) - 0.14 * Math.sin(2 * lagPhase);

  // Upstroke recovery tuck: saat sayap sedang naik (turunan positif), ujung sayap melipat aerodinamis
  const upstrokeRate = Math.max(0, -Math.sin(wingPhase));
  const rawTuck = upstrokeRate * 0.36;

  // Pose meluncur (glide): dihedral V tipis sabit dengan sedikit goyangan angin mikro
  const glideMicro = Math.sin(wingPhase * 0.25) * 0.05;
  const glideInner = 0.28 + glideMicro;
  const glideOuter = 0.06 + glideMicro * 0.7;

  const alphaInner = lerp(rawInner, glideInner, glideBlend);
  const alphaOuter = lerp(rawOuter, glideOuter, glideBlend);
  const tuck = lerp(rawTuck, 0.04, glideBlend) * (1 - brakeFlare * 0.8);

  // Reaksi gaya angkat (Newton III): badan naik halus saat downstroke, turun tipis saat upstroke
  const downstrokeLift = Math.sin(wingPhase) * (1 - glideBlend);
  const bodyBobY = -downstrokeLift * 2.1 * scale;
  const bodyPitchMicro = -downstrokeLift * 2.4;

  const totalPitch = clamp(pitchDeg + bodyPitchMicro, -32, 28);

  dom.root.style.opacity = opacity.toFixed(3);
  dom.root.style.transform = `translate3d(${x.toFixed(1)}px, ${(y + bodyBobY).toFixed(1)}px, 0) scaleX(${dir}) rotate(${totalPitch.toFixed(2)}deg) scale(${scale.toFixed(3)})`;

  if (dom.nearWing) {
    dom.nearWing.setAttribute(
      "d",
      buildWingPath(8, -2.4, -9, 1.8, alphaInner, alphaOuter, tuck, 1.0)
    );
  }

  if (dom.farWing) {
    // Sayap belakang sedikit lebih tinggi, sedikit foreshortened, dan dihedral lebih terlihat
    const farInner = clamp(alphaInner * 0.92 + 0.14, -1.0, 1.12);
    const farOuter = clamp(alphaOuter * 0.88 + 0.1, -1.0, 1.08);
    dom.farWing.setAttribute(
      "d",
      buildWingPath(11, -4.4, -5.5, -1.2, farInner, farOuter, tuck * 0.9, 0.84)
    );
  }

  if (dom.tail) {
    const tailAngle = clamp(
      -totalPitch * 0.28 - downstrokeLift * 5.0 + brakeFlare * 22,
      -16,
      28
    );
    const tailSpread = 1 + brakeFlare * 0.48 + (1 - glideBlend) * 0.08;
    dom.tail.setAttribute(
      "transform",
      `translate(-19, 1.8) rotate(${tailAngle.toFixed(1)}) scale(1, ${tailSpread.toFixed(2)}) translate(19, -1.8)`
    );
  }
}

/**
 * Siluet Burung Walet Profil Samping 3/4 (Menghadap Kanan +X)
 * Dirender murni lewat ref & SVG path terartikulasi tanpa re-render React.
 */
const ArticulatedSwallowSvg = memo(function ArticulatedSwallowSvg({
  uid,
  onRegister,
}: {
  uid: string;
  onRegister: (uid: string, refs: SwallowDomRefs) => void;
}) {
  const localRefs = useRef<SwallowDomRefs>({
    root: null,
    bodyGroup: null,
    nearWing: null,
    farWing: null,
    tail: null,
  });

  const register = useCallback(() => {
    onRegister(uid, localRefs.current);
  }, [onRegister, uid]);

  return (
    <div
      ref={(el) => {
        localRefs.current.root = el;
        register();
      }}
      data-swallow={uid}
      className="absolute top-0 left-0 w-[96px] h-[72px] -ml-[48px] -mt-[36px] opacity-0 pointer-events-none select-none will-change-transform"
    >
      <svg
        viewBox="-64 -48 128 96"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`wingFar-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3c5449" />
            <stop offset="65%" stopColor="#263830" />
            <stop offset="100%" stopColor="#16231d" />
          </linearGradient>
          <linearGradient id={`wingNear-${uid}`} x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#2c4138" />
            <stop offset="50%" stopColor="#1c2c25" />
            <stop offset="100%" stopColor="#121e19" />
          </linearGradient>
          <linearGradient id={`bodyGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#273b32" />
            <stop offset="55%" stopColor="#182620" />
            <stop offset="100%" stopColor="#111b17" />
          </linearGradient>
        </defs>

        {/* 1. SAYAP BELAKANG (FAR WING - Perspektif 3/4) */}
        <path
          ref={(el) => {
            localRefs.current.farWing = el;
            register();
          }}
          d={buildWingPath(11, -4.4, -5.5, -1.2, 0.35, 0.14, 0.04, 0.84)}
          fill={`url(#wingFar-${uid})`}
          stroke="#5c756a"
          strokeWidth="0.6"
          strokeOpacity="0.45"
          strokeLinejoin="round"
        />

        {/* 2. EKOR GUNTING BERCABANG KHAS WALET */}
        <g
          ref={(el) => {
            localRefs.current.tail = el;
            register();
          }}
        >
          <path
            d="M -18 0.2 L -48 -5.0 L -31 1.8 L -47 8.8 L -18 3.6 Z"
            fill={`url(#bodyGrad-${uid})`}
            stroke="#5c756a"
            strokeWidth="0.55"
            strokeOpacity="0.55"
            strokeLinejoin="round"
          />
          <path
            d="M -19 1.8 L -31 1.8"
            stroke="#9fb3a8"
            strokeWidth="0.45"
            strokeOpacity="0.45"
          />
        </g>

        {/* 3. BADAN AERODINAMIS, DADA, KEPALA & PARUH */}
        <g
          ref={(el) => {
            localRefs.current.bodyGroup = el;
            register();
          }}
        >
          <path
            d="M -21 0.5 C -10 -3.2, 4 -4.5, 16 -3.8 C 20 -5.6, 25.5 -5.8, 28 -2.8 C 28.5 -0.8, 26.8 1.6, 23 2.8 C 15 5.8, 2 6.6, -11 4.8 C -16 4.1, -19.5 3.6, -21 2.8 Z"
            fill={`url(#bodyGrad-${uid})`}
            stroke="#4e665c"
            strokeWidth="0.6"
            strokeOpacity="0.55"
          />
          {/* Dada Cerah Alami Burung Walet */}
          <path
            d="M -8 4.4 C 4 6.1, 16 5.3, 24.2 2.1 C 16.8 3.8, 5 4.2, -8 4.4 Z"
            fill="#e7ede8"
            fillOpacity="0.88"
          />
          {/* Paruh Tajam Menghadap Arah Terbang */}
          <path d="M 27.2 -3.3 L 34.0 -1.7 L 27.4 -0.4 Z" fill="#3e524a" />
          {/* Kilau Mata */}
          <circle cx="23.8" cy="-2.7" r="1.05" fill="#f3f6f3" />
        </g>

        {/* 4. SAYAP DEPAN (NEAR WING - Terartikulasi 2-sendi) */}
        <path
          ref={(el) => {
            localRefs.current.nearWing = el;
            register();
          }}
          d={buildWingPath(8, -2.4, -9, 1.8, 0.28, 0.06, 0.04, 1.0)}
          fill={`url(#wingNear-${uid})`}
          stroke="#6b8579"
          strokeWidth="0.7"
          strokeOpacity="0.65"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
});

/**
 * Burung Walet Bertengger di Ranting (Dengan gerak kepala menoleh, napas halus, & sentakan ekor alami)
 */
function MinimalistPerchedSwallow({
  visible,
  onTakeoff,
  anchorRef,
}: {
  visible: boolean;
  onTakeoff: () => void;
  anchorRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={anchorRef}
      onClick={visible ? onTakeoff : undefined}
      title={visible ? "Klik untuk menerbangkan burung walet" : undefined}
      className={`absolute top-[24.5%] right-[46%] w-[14%] aspect-[46/40] transition-opacity duration-200 ${
        visible
          ? "opacity-100 cursor-pointer pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="anim-perched-breathe w-full h-full">
        <svg viewBox="0 0 46 40" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="perchedSwallowGrad" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#354b41" />
              <stop offset="50%" stopColor="#21322a" />
              <stop offset="100%" stopColor="#13211c" />
            </linearGradient>
          </defs>

          {/* Ekor Walet Bercabang dengan sentakan periodik alami */}
          <g className="anim-perched-tail">
            <path
              d="M 24 25 L 38 38 L 31 35 L 34 40 L 22 28 Z"
              fill="url(#perchedSwallowGrad)"
              stroke="#5c756a"
              strokeWidth="0.55"
              strokeOpacity="0.6"
            />
          </g>

          {/* Kaki mungil mencengkeram ranting */}
          <path
            d="M 16 28 L 15 32.5 M 19 28 L 18 32.5"
            stroke="#3e524a"
            strokeWidth="1"
            strokeLinecap="round"
          />

          {/* Badan & Dada */}
          <path
            d="M 15 14 C 20 13, 25 16, 27 21 C 29 25, 27 29, 24 32 C 21 31, 18 28, 16 23 C 14 19, 14 16, 15 14 Z"
            fill="url(#perchedSwallowGrad)"
            stroke="#5c756a"
            strokeWidth="0.6"
            strokeOpacity="0.65"
          />

          {/* Sayap tertutup rapi menyilang di punggung */}
          <path
            d="M 16 16 C 18 16, 27 21, 30 28 C 27 28.5, 22 27, 18 22 Z"
            fill="#16241e"
            stroke="#6b8579"
            strokeWidth="0.55"
            strokeOpacity="0.6"
          />

          {/* Kepala menoleh perlahan mengamati langit */}
          <g className="anim-perched-head">
            <path
              d="M 9 15 C 8 11, 11 8, 15 8 C 18 8, 20 10, 19 14 C 16 13, 12 13, 9 15 Z"
              fill="#24382f"
              stroke="#5c756a"
              strokeWidth="0.5"
              strokeOpacity="0.65"
            />
            <path d="M 3.8 14 L 9 12.4 L 9 15.8 Z" fill="#3e524a" />
            <circle cx="12.2" cy="11.4" r="0.8" fill="#f3f6f3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * Ranting Pohon Pojok Kanan Atas (Natural Olive-Pine Corner Branch)
 */
function MinimalistCornerBranch({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className="absolute top-16 right-0 pointer-events-none z-10 w-[160px] sm:w-[300px] aspect-[360/240] overflow-visible opacity-90">
      <div className="anim-branch-sway w-full h-full relative">
        <svg viewBox="0 0 360 240" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="zenBark" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#464037" />
              <stop offset="60%" stopColor="#312e27" />
              <stop offset="100%" stopColor="#1f1e1a" />
            </linearGradient>

            <linearGradient id="zenLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2f6b56" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#1b5644" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#143a2e" />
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
            stroke="#5a5247"
            strokeWidth="0.5"
            strokeOpacity="0.45"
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
              stroke="#1b5644"
              strokeWidth="0.5"
              strokeOpacity="0.55"
            />
            <path
              d="M 218 22 C 213 12, 202 10, 196 17 C 204 21, 213 22, 218 22 Z"
              fill="url(#zenLeaf)"
              stroke="#1b5644"
              strokeWidth="0.5"
              strokeOpacity="0.45"
            />
            <path
              d="M 85 106 C 75 100, 64 104, 58 113 C 69 115, 80 111, 85 106 Z"
              fill="url(#zenLeaf)"
              stroke="#1b5644"
              strokeWidth="0.6"
              strokeOpacity="0.6"
            />
            <path
              d="M 142 96 C 137 87, 127 86, 122 93 C 130 96, 138 97, 142 96 Z"
              fill="url(#zenLeaf)"
              stroke="#1b5644"
              strokeWidth="0.5"
              strokeOpacity="0.45"
            />
            <path
              d="M 120 172 C 111 168, 100 173, 96 183 C 107 183, 116 178, 120 172 Z"
              fill="url(#zenLeaf)"
              stroke="#1b5644"
              strokeWidth="0.5"
              strokeOpacity="0.55"
            />
            <path
              d="M 50 142 C 39 138, 28 145, 25 155 C 36 155, 46 150, 50 142 Z"
              fill="url(#zenLeaf)"
              stroke="#1b5644"
              strokeWidth="0.5"
              strokeOpacity="0.55"
            />
          </g>
        </svg>

        {children}
      </div>
    </div>
  );
}

const FLOCK_PRESETS: Array<{
  id: string;
  mobileVisible: boolean;
  dir: 1 | -1;
  depth: number;
  baseYRatio: number;
  opacity: number;
  startXRatio: number;
  baseSpeed: number;
  flapFreq: number;
  thermalPhase: number;
  thermalSpeed: number;
  thermalAmp: number;
  initialMode: "flap" | "glide";
  initialTimer: number;
}> = [
  {
    // 1. Walet Depan Utama (Kiri -> Kanan, lincah dengan siklus kepak & luncur anggun)
    id: "lead-ltr",
    mobileVisible: true,
    dir: 1,
    depth: 0.92,
    baseYRatio: 0.175,
    opacity: 0.85,
    startXRatio: 0.14,
    baseSpeed: 96,
    flapFreq: 3.45,
    thermalPhase: 0.4,
    thermalSpeed: 0.42,
    thermalAmp: 16,
    initialMode: "flap",
    initialTimer: 0.95,
  },
  {
    // 2. Pasangan Pendamping (Kiri -> Kanan, mengikuti beriringan dengan fase kepak berbeda)
    id: "wingman-ltr",
    mobileVisible: false,
    dir: 1,
    depth: 0.78,
    baseYRatio: 0.22,
    opacity: 0.76,
    startXRatio: 0.03,
    baseSpeed: 88,
    flapFreq: 3.7,
    thermalPhase: 1.5,
    thermalSpeed: 0.39,
    thermalAmp: 15,
    initialMode: "glide",
    initialTimer: 1.1,
  },
  {
    // 3. Walet Meluncur Tinggi (Jauh di cakrawala atas, lebih pelan untuk parallax kedalaman)
    id: "high-ltr",
    mobileVisible: false,
    dir: 1,
    depth: 0.52,
    baseYRatio: 0.16,
    opacity: 0.48,
    startXRatio: 0.58,
    baseSpeed: 56,
    flapFreq: 2.95,
    thermalPhase: 2.6,
    thermalSpeed: 0.28,
    thermalAmp: 12,
    initialMode: "glide",
    initialTimer: 1.8,
  },
  {
    // 4. Walet Arus Balik (Kanan -> Kiri, menyusuri angin lembut di langit tengah)
    id: "mid-rtl",
    mobileVisible: true,
    dir: -1,
    depth: 0.74,
    baseYRatio: 0.48,
    opacity: 0.74,
    startXRatio: 0.78,
    baseSpeed: 84,
    flapFreq: 3.55,
    thermalPhase: 3.8,
    thermalSpeed: 0.36,
    thermalAmp: 18,
    initialMode: "flap",
    initialTimer: 1.15,
  },
  {
    // 5. Walet Latar Jauh (Kanan -> Kiri, kedalaman atmosfer lembut)
    id: "far-rtl",
    mobileVisible: false,
    dir: -1,
    depth: 0.46,
    baseYRatio: 0.19,
    opacity: 0.42,
    startXRatio: 0.38,
    baseSpeed: 48,
    flapFreq: 2.85,
    thermalPhase: 5.1,
    thermalSpeed: 0.25,
    thermalAmp: 15,
    initialMode: "glide",
    initialTimer: 1.6,
  },
];

/**
 * The Sky Swallows Atmosphere (Kawanan Burung Walet Realistis di Langit)
 * - Profil samping 3/4 menghadap arah terbang dengan kepakan 2-sendi (bahu + ujung bulu primer phase-lag)
 * - Siklus bounding flight alami: kepakan bertenaga (climb) diselingi meluncur sabit (glide)
 * - Burung bertengger di ranting lepas landas langsung dari dahan (drop-launch), melintas, lalu mendarat kembali dengan flare ekor
 * - Otomatis pause lewat IntersectionObserver saat pengguna scroll melewati Hero (0% beban scroll)
 */
export default function FlyingBirds() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const perchAnchorRef = useRef<HTMLDivElement | null>(null);

  const [isPerched, setIsPerched] = useState(true);

  const flockDomRefs = useRef<Array<SwallowDomRefs | null>>(
    FLOCK_PRESETS.map(() => null)
  );
  const branchDomRef = useRef<SwallowDomRefs | null>(null);

  const registerSwallowDom = useCallback((uid: string, refs: SwallowDomRefs) => {
    if (uid === "branch") {
      branchDomRef.current = refs;
      return;
    }
    const idx = FLOCK_PRESETS.findIndex((p) => p.id === uid);
    if (idx !== -1) {
      flockDomRefs.current[idx] = refs;
    }
  }, []);

  const branchStateRef = useRef<BranchBirdState>({
    stage: "perched",
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    dir: -1,
    pitchDeg: 0,
    wingPhase: 0,
    flapFreq: 5.0,
    glideBlend: 0,
    brakeFlare: 0,
    stageTime: 0,
    opacity: 0,
  });

  const getPerchCoords = useCallback(() => {
    const container = containerRef.current;
    const anchor = perchAnchorRef.current;
    if (!container || !anchor) {
      return { x: 900, y: 90 };
    }
    const cRect = container.getBoundingClientRect();
    const aRect = anchor.getBoundingClientRect();
    return {
      x: aRect.left - cRect.left + aRect.width * 0.48,
      y: aRect.top - cRect.top + aRect.height * 0.48,
    };
  }, []);

  const triggerTakeoff = useCallback(() => {
    const bs = branchStateRef.current;
    if (bs.stage !== "perched") return;

    const perch = getPerchCoords();
    bs.stage = "flying_out";
    bs.stageTime = 0;
    bs.x = perch.x;
    bs.y = perch.y;
    // Burung walet lepas landas dengan sedikit menjatuhkan diri dari ranting untuk meraih momentum udara
    bs.vx = -68;
    bs.vy = 54;
    bs.dir = -1;
    bs.pitchDeg = 22;
    bs.wingPhase = 0.2;
    bs.flapFreq = 5.4;
    bs.glideBlend = 0;
    bs.brakeFlare = 0;
    bs.opacity = 1;
    setIsPerched(false);
  }, [getPerchCoords]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;
    let isMobile = width < 640;

    // Inisialisasi state tiap burung dalam kawanan
    const flock: FlockBirdState[] = FLOCK_PRESETS.map((preset, idx) => ({
      id: preset.id,
      mobileVisible: preset.mobileVisible,
      dir: preset.dir,
      depth: preset.depth,
      baseYRatio: preset.baseYRatio,
      opacity: preset.opacity,
      x: preset.startXRatio * width,
      y: preset.baseYRatio * height,
      vx: preset.dir * preset.baseSpeed,
      vy: 0,
      baseSpeed: preset.baseSpeed,
      pitchDeg: 0,
      wingPhase: idx * 1.45,
      flapFreq: preset.flapFreq,
      mode: preset.initialMode,
      modeTimer: preset.initialTimer,
      glideBlend: preset.initialMode === "glide" ? 1 : 0,
      thermalPhase: preset.thermalPhase,
      thermalSpeed: preset.thermalSpeed,
      thermalAmp: preset.thermalAmp,
    }));

    // Jika pengguna memilih reduced-motion, tampilkan pose meluncur tenang tanpa loop rAF
    if (reducedMotion) {
      flock.forEach((b, i) => {
        const dom = flockDomRefs.current[i];
        if (!dom) return;
        const show = !isMobile || b.mobileVisible;
        applySwallowPose(
          dom,
          b.x,
          b.y,
          b.dir,
          b.depth * 0.88,
          -3,
          0.4,
          1,
          0,
          show ? b.opacity : 0
        );
      });
      return;
    }

    const onResize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      isMobile = width < 640;
    };
    window.addEventListener("resize", onResize, { passive: true });

    // Tangkap klik pada burung bertengger meski layer langit berada di z-0 di bawah <main z-10>
    const onPointerDown = (e: PointerEvent) => {
      if (branchStateRef.current.stage !== "perched") return;
      const target = e.target as HTMLElement | null;
      if (target && target.closest("a, button, input, textarea, [role='dialog']")) {
        return;
      }
      const anchor = perchAnchorRef.current;
      if (!anchor) return;
      const rect = anchor.getBoundingClientRect();
      const pad = 16;
      if (
        e.clientX >= rect.left - pad &&
        e.clientX <= rect.right + pad &&
        e.clientY >= rect.top - pad &&
        e.clientY <= rect.bottom + pad
      ) {
        triggerTakeoff();
      }
    };
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 }
    );
    observer.observe(container);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);

      if (!isVisible || document.hidden || document.documentElement.dataset.motion === "paused") {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // 1. UPDATE KAWANAN BURUNG DI LANGIT (Flap-Climb -> Glide-Arc -> Thermal Wind)
      for (let i = 0; i < flock.length; i++) {
        const b = flock[i];
        const dom = flockDomRefs.current[i];
        if (!dom) continue;

        if (isMobile && !b.mobileVisible) {
          if (dom.root) dom.root.style.opacity = "0";
          continue;
        }

        b.thermalPhase += dt * b.thermalSpeed;
        const targetY =
          b.baseYRatio * height +
          Math.sin(b.thermalPhase) * b.thermalAmp +
          Math.cos(b.thermalPhase * 0.55) * (b.thermalAmp * 0.4);

        const yError = targetY - b.y;

        // Pergantian mode kepak & meluncur (bounding flight)
        b.modeTimer -= dt;
        if (b.modeTimer <= 0) {
          if (b.mode === "flap") {
            // Hanya masuk meluncur jika tidak sedang perlu menanjak tajam
            if (yError > -14) {
              b.mode = "glide";
              b.modeTimer = 0.95 + Math.random() * 1.45;
            } else {
              b.modeTimer = 0.45 + Math.random() * 0.35;
            }
          } else {
            b.mode = "flap";
            b.modeTimer = 0.72 + Math.random() * 0.85;
          }
        }

        // Smooth blend antara flap (0) dan glide (1)
        const targetGlide = b.mode === "glide" ? 1 : 0;
        b.glideBlend = lerp(b.glideBlend, targetGlide, Math.min(1, dt * 5.2));

        // Kecepatan horizontal alami: sedikit lebih cepat saat menukik meluncur, mantap saat mengepak
        const diveBoost = clamp(b.vy * 0.22, -10, 14);
        const speedScale = isMobile ? 0.72 : 1.0;
        const desiredVx = b.dir * (b.baseSpeed * speedScale + diveBoost);
        b.vx = lerp(b.vx, desiredVx, Math.min(1, dt * 2.5));

        // Gaya vertikal alami: dorongan naik saat mengepak, luncuran turun lembut saat meluncur + kontur termal
        const flapLiftAccel = (1 - b.glideBlend) * -28;
        const glideGravity = b.glideBlend * 22;
        const thermalSpring = yError * 0.95;
        const desiredVy = clamp(
          thermalSpring + flapLiftAccel * 0.55 + glideGravity * 0.55,
          -44,
          44
        );
        b.vy = lerp(b.vy, desiredVy, Math.min(1, dt * 2.4));

        b.x += b.vx * dt;
        b.y += b.vy * dt;

        // Laju kepakan sayap (sedikit lebih cepat saat sedang menanjak)
        const climbFreqBoost = b.vy < -6 ? 1.16 : 1.0;
        const effectiveFreq = b.flapFreq * climbFreqBoost;
        b.wingPhase += dt * Math.PI * 2 * effectiveFreq * (1 - b.glideBlend * 0.78);

        // Sudut pitch halus mengikuti tangen jalur terbang (paruh selalu menghadap arah gerak)
        const targetPitch = clamp(
          (Math.atan2(b.vy, Math.max(25, Math.abs(b.vx))) * 180) / Math.PI,
          -20,
          20
        );
        b.pitchDeg = lerp(b.pitchDeg, targetPitch, Math.min(1, dt * 6.5));

        // Wrap-around mulus di luar tepi layar dengan variasi ketinggian halus
        const margin = 95;
        if (b.dir === 1 && b.x > width + margin) {
          b.x = -margin;
          b.y = clamp(b.baseYRatio * height + (Math.random() - 0.5) * 30, 36, height * 0.36);
          b.vy = (Math.random() - 0.5) * 14;
        } else if (b.dir === -1 && b.x < -margin) {
          b.x = width + margin;
          b.y = clamp(b.baseYRatio * height + (Math.random() - 0.5) * 30, 36, height * 0.36);
          b.vy = (Math.random() - 0.5) * 14;
        }

        // Fade-in/fade-out lembut di dekat tepi layar
        const edgeDist = Math.min(b.x + 40, width + 40 - b.x);
        const edgeFade = clamp(edgeDist / 85, 0, 1);

        applySwallowPose(
          dom,
          b.x,
          b.y,
          b.dir,
          b.depth * (isMobile ? 0.74 : 0.9),
          b.pitchDeg,
          b.wingPhase,
          b.glideBlend,
          0,
          b.opacity * edgeFade
        );
      }

      // 2. UPDATE BURUNG DAHAN INTERAKTIF (Bertengger -> Drop-Launch -> Meluncur -> Kembali Mendarat Flare)
      const bs = branchStateRef.current;
      const bDom = branchDomRef.current;
      bs.stageTime += dt;

      if (bs.stage === "perched") {
        if (bDom?.root) bDom.root.style.opacity = "0";
        // Lepas landas otomatis setelah bertengger ~9.5 detik
        if (bs.stageTime >= 9.5) {
          triggerTakeoff();
        }
      } else if (bs.stage === "flying_out") {
        // Fase 0..0.55s: Drop-off energetik dari dahan lalu menanjak melengkung
        if (bs.stageTime < 0.55) {
          bs.vx = lerp(bs.vx, -(isMobile ? 120 : 168), Math.min(1, dt * 4.5));
          bs.vy = lerp(bs.vy, 38 - bs.stageTime * 110, Math.min(1, dt * 6));
          bs.flapFreq = 5.4;
          bs.glideBlend = lerp(bs.glideBlend, 0, Math.min(1, dt * 8));
        } else if (bs.stageTime < 2.2) {
          // Menanjak halus dan bertransisi ke meluncur anggun melintasi langit atas
          bs.vx = lerp(bs.vx, -(isMobile ? 115 : 158), Math.min(1, dt * 2.5));
          const arcTargetVy = -18 + Math.sin((bs.stageTime - 0.55) * 2.0) * 24;
          bs.vy = lerp(bs.vy, arcTargetVy, Math.min(1, dt * 3));
          const inGlide = bs.stageTime > 1.15;
          bs.flapFreq = 3.9;
          bs.glideBlend = lerp(bs.glideBlend, inGlide ? 0.92 : 0, Math.min(1, dt * 4.5));
        } else {
          // Kepakan ringan kedua lalu meluncur keluar tepi kiri layar
          bs.vx = lerp(bs.vx, -(isMobile ? 118 : 152), Math.min(1, dt * 2.0));
          const waveVy = Math.cos(bs.stageTime * 1.9) * 22;
          bs.vy = lerp(bs.vy, waveVy, Math.min(1, dt * 2.5));
          const periodicGlide = Math.sin(bs.stageTime * 2.1) > 0.15;
          bs.flapFreq = 3.75;
          bs.glideBlend = lerp(bs.glideBlend, periodicGlide ? 0.9 : 0, Math.min(1, dt * 4.2));
        }

        bs.x += bs.vx * dt;
        bs.y += bs.vy * dt;
        bs.wingPhase += dt * Math.PI * 2 * bs.flapFreq * (1 - bs.glideBlend * 0.78);

        const targetPitch = clamp(
          (Math.atan2(bs.vy, Math.max(30, Math.abs(bs.vx))) * 180) / Math.PI,
          -24,
          26
        );
        bs.pitchDeg = lerp(bs.pitchDeg, targetPitch, Math.min(1, dt * 7));

        const fadeIn = clamp(bs.stageTime / 0.14, 0, 1);
        const fadeOut = clamp((bs.x + 70) / 80, 0, 1);
        bs.opacity = 0.95 * fadeIn * fadeOut;

        if (bDom) {
          applySwallowPose(
            bDom,
            bs.x,
            bs.y,
            -1,
            isMobile ? 0.72 : 0.92,
            bs.pitchDeg,
            bs.wingPhase,
            bs.glideBlend,
            0,
            bs.opacity
          );
        }

        if (bs.x < -85 || bs.stageTime > 12) {
          bs.stage = "offscreen_wait";
          bs.stageTime = 0;
          if (bDom?.root) bDom.root.style.opacity = "0";
        }
      } else if (bs.stage === "offscreen_wait") {
        if (bDom?.root) bDom.root.style.opacity = "0";
        // Jeda 2.2 detik sebelum terbang kembali menuju ranting
        if (bs.stageTime >= 2.2) {
          const perch = getPerchCoords();
          bs.stage = "returning";
          bs.stageTime = 0;
          bs.x = -70;
          bs.y = clamp(perch.y + 52, 70, height * 0.34);
          bs.vx = isMobile ? 115 : 165;
          bs.vy = -8;
          bs.dir = 1;
          bs.pitchDeg = -4;
          bs.wingPhase = 0;
          bs.flapFreq = 3.8;
          bs.glideBlend = 0.75;
          bs.brakeFlare = 0;
          bs.opacity = 0;
        }
      } else if (bs.stage === "returning") {
        const perch = getPerchCoords();
        const dx = perch.x - bs.x;
        const dy = perch.y - bs.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 14 || bs.stageTime > 11) {
          // Mendarat mulus di ranting
          bs.stage = "perched";
          bs.stageTime = 0;
          bs.brakeFlare = 0;
          if (bDom?.root) bDom.root.style.opacity = "0";
          setIsPerched(true);
        } else {
          // Kurva pendekatan: sedikit menukik lalu menanjak halus (swoop-up landing) ke ranting
          const approachFactor = clamp(dist / 160, 0, 1);
          const inFlare = dist < 135;

          const desiredSpeed = inFlare
            ? Math.max(26, dist * 1.15)
            : isMobile
              ? 118
              : 172;

          // Target sedikit di bawah ranting saat jauh agar melakukan swoop-up alami menjelang mendarat
          const arcYOffset = approachFactor * 26;
          const aimX = dx;
          const aimY = dy + arcYOffset;
          const aimLen = Math.max(1, Math.hypot(aimX, aimY));

          const desiredVx = (aimX / aimLen) * desiredSpeed;
          const desiredVy = (aimY / aimLen) * desiredSpeed;

          bs.vx = lerp(bs.vx, desiredVx, Math.min(1, dt * (inFlare ? 6.5 : 3.2)));
          bs.vy = lerp(bs.vy, desiredVy, Math.min(1, dt * (inFlare ? 6.5 : 3.2)));

          bs.x += bs.vx * dt;
          bs.y += bs.vy * dt;

          // Saat mendekat (<135px), burung mengepak cepat untuk mengerem & melebarkan ekor (flare)
          bs.brakeFlare = lerp(bs.brakeFlare, inFlare ? clamp(1 - dist / 135, 0, 1) : 0, Math.min(1, dt * 6));
          bs.flapFreq = inFlare ? 5.6 : 3.6;
          const glideTarget = inFlare ? 0 : Math.sin(bs.stageTime * 2.2) > 0.05 ? 0.88 : 0;
          bs.glideBlend = lerp(bs.glideBlend, glideTarget, Math.min(1, dt * 5));
          bs.wingPhase += dt * Math.PI * 2 * bs.flapFreq * (1 - bs.glideBlend * 0.78);

          const flightPitch = (Math.atan2(bs.vy, Math.max(18, Math.abs(bs.vx))) * 180) / Math.PI;
          const targetPitch = clamp(flightPitch - bs.brakeFlare * 22, -30, 18);
          bs.pitchDeg = lerp(bs.pitchDeg, targetPitch, Math.min(1, dt * 7.5));

          const enterFade = clamp((bs.x + 65) / 80, 0, 1);
          const settleFade = clamp(dist / 22, 0.25, 1);
          bs.opacity = 0.94 * enterFade * settleFade;

          if (bDom) {
            applySwallowPose(
              bDom,
              bs.x,
              bs.y,
              1,
              isMobile ? 0.72 : 0.92,
              bs.pitchDeg,
              bs.wingPhase,
              bs.glideBlend,
              bs.brakeFlare,
              bs.opacity
            );
          }
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [getPerchCoords, triggerTakeoff]);

  return (
    <div
      ref={containerRef}
      className="absolute top-0 left-0 right-0 h-[560px] pointer-events-none z-0 overflow-hidden"
    >
      {/* 1. RANTING POHON & BURUNG BERTENGGER INTERAKTIF */}
      <MinimalistCornerBranch>
        <MinimalistPerchedSwallow
          visible={isPerched}
          onTakeoff={triggerTakeoff}
          anchorRef={perchAnchorRef}
        />
      </MinimalistCornerBranch>

      {/* 2. BURUNG DAHAN SAAT LEPAS LANDAS & MENDARAT KEMBALI */}
      <ArticulatedSwallowSvg uid="branch" onRegister={registerSwallowDom} />

      {/* 3. KAWANAN BURUNG WALET TERBANG ALAMI BERLAPIS KEDALAMAN */}
      {FLOCK_PRESETS.map((preset) => (
        <ArticulatedSwallowSvg
          key={preset.id}
          uid={preset.id}
          onRegister={registerSwallowDom}
        />
      ))}
    </div>
  );
}
