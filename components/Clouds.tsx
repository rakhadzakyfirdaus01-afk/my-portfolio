/**
 * Awan Pagi Lembut (Daylight Mist Cumulus Clouds)
 * - Animasi CSS GPU transform (translate3d) murni tanpa Gaussian blur berat
 * - Ditempatkan di langit atas Hero dengan warna kabut pagi alami (tanpa glow neon biru)
 */
export default function Clouds() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-16 left-0 right-0 z-0 h-[560px] overflow-hidden"
    >
      {/* Awan Utama (Kiri ke Kanan) */}
      <div
        className="anim-cloud-ltr absolute top-6 left-[-22%] w-[360px] sm:w-[660px] opacity-80"
        style={{ animationDuration: "68s" }}
      >
        <svg viewBox="0 0 460 170" className="h-auto w-full">
          <defs>
            <linearGradient id="cloudMist1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#e5ede8" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#d3e0d8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 70 140 C 40 140, 10 120, 10 92 C 10 70, 32 55, 55 60 C 72 32, 115 15, 155 32 C 185 10, 240 10, 275 32 C 310 15, 360 22, 385 55 C 415 55, 450 78, 450 105 C 450 135, 420 140, 390 140 Z"
            fill="url(#cloudMist1)"
          />
        </svg>
      </div>

      {/* Awan Sedang (Desktop) */}
      <div
        className="hidden sm:block anim-cloud-ltr absolute top-36 left-[-26%] w-[580px] opacity-70"
        style={{ animationDuration: "84s", animationDelay: "-24s" }}
      >
        <svg viewBox="0 0 420 140" className="h-auto w-full">
          <defs>
            <linearGradient id="cloudMist2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="60%" stopColor="#dee8e2" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#cedcd4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 50 110 C 25 110, 8 96, 8 78 C 8 60, 26 48, 45 52 C 62 28, 98 16, 134 30 C 165 12, 215 12, 245 30 C 275 14, 322 20, 345 46 C 375 46, 410 62, 410 86 C 410 106, 385 110, 360 110 Z"
            fill="url(#cloudMist2)"
          />
        </svg>
      </div>

      {/* Awan Kanan ke Kiri (Desktop) */}
      <div
        className="hidden sm:block anim-cloud-rtl absolute top-20 right-[-22%] w-[500px] opacity-65"
        style={{ animationDuration: "92s", animationDelay: "-14s" }}
      >
        <svg viewBox="0 0 380 130" className="h-auto w-full">
          <defs>
            <linearGradient id="cloudMist3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="60%" stopColor="#e2ebe5" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#d2dfd7" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 45 105 C 22 105, 6 92, 6 75 C 6 60, 22 50, 38 54 C 52 32, 82 20, 112 32 C 135 15, 175 15, 198 32 C 224 20, 265 24, 284 46 C 310 46, 344 60, 344 80 C 344 100, 322 105, 298 105 Z"
            fill="url(#cloudMist3)"
          />
        </svg>
      </div>
    </div>
  );
}
