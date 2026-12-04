/**
 * Awan Kumulus Estetik (Aesthetic Drifting Clouds)
 * Didesain khusus untuk tema Langit & Samudra:
 * - Menggunakan animasi CSS GPU transform (translate3d) murni tanpa membebani main thread
 * - Bebas filter Gaussian blur berat sehingga scrolling tetap mulus 60/120 FPS
 */
export default function Clouds() {
  return (
    <div className="absolute top-0 left-0 right-0 h-[120vh] pointer-events-none z-0 overflow-hidden">
      {/* 1. SAPUAN CAHAYA LANGIT / ATMOSPHERIC CELESTIAL GLOW (Static Radial Gradient - Zero Blur Cost) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 40% at 30% 12%, rgba(56,189,248,0.12), transparent 70%), radial-gradient(ellipse 55% 35% at 75% 18%, rgba(59,130,246,0.10), transparent 70%)",
        }}
      />

      {/* 2. AWAN KUMULUS UTAMA (Kiri Atas melayang ke Kanan) */}
      <div
        className="anim-cloud-ltr absolute top-8 left-[-20%] w-[380px] sm:w-[680px] opacity-40"
        style={{ animationDuration: "65s" }}
      >
        <svg viewBox="0 0 460 170" className="w-full h-auto">
          <defs>
            <linearGradient id="cloudMainGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="35%" stopColor="#e0f2fe" stopOpacity="0.6" />
              <stop offset="75%" stopColor="#7dd3fc" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 70 140 C 40 140, 10 120, 10 92 C 10 70, 32 55, 55 60 C 72 32, 115 15, 155 32 C 185 10, 240 10, 275 32 C 310 15, 360 22, 385 55 C 415 55, 450 78, 450 105 C 450 135, 420 140, 390 140 Z"
            fill="url(#cloudMainGrad1)"
          />
        </svg>
      </div>

      {/* 3. AWAN SEDANG 2 (Desktop Only - Strato-Kumulus) */}
      <div
        className="hidden sm:block anim-cloud-ltr absolute top-44 left-[-25%] w-[600px] opacity-35"
        style={{ animationDuration: "82s", animationDelay: "-22s" }}
      >
        <svg viewBox="0 0 420 140" className="w-full h-auto">
          <defs>
            <linearGradient id="cloudMainGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.75" />
              <stop offset="45%" stopColor="#bae6fd" stopOpacity="0.5" />
              <stop offset="85%" stopColor="#38bdf8" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 50 110 C 25 110, 8 96, 8 78 C 8 60, 26 48, 45 52 C 62 28, 98 16, 134 30 C 165 12, 215 12, 245 30 C 275 14, 322 20, 345 46 C 375 46, 410 62, 410 86 C 410 106, 385 110, 360 110 Z"
            fill="url(#cloudMainGrad2)"
          />
        </svg>
      </div>

      {/* 4. AWAN 3 (Desktop Only - Kanan ke Kiri) */}
      <div
        className="hidden sm:block anim-cloud-rtl absolute top-28 right-[-22%] w-[520px] opacity-30"
        style={{ animationDuration: "90s", animationDelay: "-12s" }}
      >
        <svg viewBox="0 0 380 130" className="w-full h-auto">
          <defs>
            <linearGradient id="cloudMainGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
              <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 45 105 C 22 105, 6 92, 6 75 C 6 60, 22 50, 38 54 C 52 32, 82 20, 112 32 C 135 15, 175 15, 198 32 C 224 20, 265 24, 284 46 C 310 46, 344 60, 344 80 C 344 100, 322 105, 298 105 Z"
            fill="url(#cloudMainGrad3)"
          />
        </svg>
      </div>

      {/* 5. GRADASI KABUT LANGIT HORIZON */}
      <div className="absolute top-0 left-0 right-0 h-[480px] bg-gradient-to-b from-sky-400/10 via-sky-500/5 to-transparent pointer-events-none" />
    </div>
  );
}
