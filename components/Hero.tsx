import { ArrowDown, MessageCircle, Download } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-transparent">
      {/* Subtle Topographic Contour Waves */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100 200 C 200 100, 400 400, 800 250 S 1400 150, 1800 350" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
          <path d="M-100 350 C 300 250, 600 500, 1000 350 S 1500 250, 1900 450" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
          <path d="M-100 500 C 250 400, 700 650, 1100 500 S 1600 400, 2000 600" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
          <path d="M-100 650 C 350 550, 800 800, 1200 650 S 1700 550, 2100 750" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Sky & Oceanic Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 35%, rgba(14,165,233,0.16), transparent 70%), radial-gradient(ellipse 40% 35% at 75% 70%, rgba(37,99,235,0.12), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        {/* Welcome Tag */}
        <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-sky-400 mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
          <span>WELCOME TO MY PORTOFOLIO</span>
        </div>

        {/* Big Bold Headline (Langsung tampil instan saat load) */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-[1.05]">
          RAKHA DZAKY <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent inline-block">
            FIRDAUS
          </span>
        </h1>

        {/* Role & School Badge Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base font-medium text-zinc-300">
          <span className="px-3 py-1 rounded-full bg-zinc-900/75 border border-zinc-800">
            Software Engineer
          </span>
          <span className="text-zinc-600">•</span>
          <span className="px-3 py-1 rounded-full bg-sky-950/60 border border-sky-500/40 text-sky-300 font-semibold shadow-sm shadow-sky-500/10">
            AI Web Developer
          </span>
          <span className="text-zinc-600">•</span>
          <span className="px-3 py-1 rounded-full bg-zinc-900/75 border border-zinc-800">
            SMK Antartika 2 Sidoarjo
          </span>
        </div>

        {/* Bio Ringkas */}
        <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-zinc-300">
          Aku berfokus pada pengembangan aplikasi web modern menggunakan Next.js, integrasi Gemini AI API, serta perancangan antarmuka yang bersih, cepat, dan berdampak nyata.
        </p>

        {/* Action Buttons */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#proyek"
            className="inline-flex items-center gap-2.5 rounded-full bg-sky-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-sky-600/30 transition-[transform,background-color] duration-200 hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.98] hover:bg-sky-500"
          >
            <span>Lihat Portofolio</span>
            <ArrowDown size={15} />
          </Link>

          <a
            href="/CV_Rakha_Dzaky_Firdaus.pdf"
            download="CV_Rakha_Dzaky_Firdaus.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-sky-500/40 bg-sky-950/50 px-6 py-3.5 text-sm font-semibold text-sky-300 shadow-lg shadow-sky-950/20 transition-[transform,background-color,border-color] duration-200 hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.98] hover:border-sky-400 hover:bg-sky-900/50"
          >
            <Download size={16} className="text-sky-400" />
            <span>Download CV</span>
          </a>

          <a
            href="https://wa.me/6281228358630?text=Halo%20Rakha,%20saya%20melihat%20portofolio%20Anda%20dan%20tertarik%20untuk%20berkolaborasi."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-zinc-700 bg-zinc-900/90 px-6 py-3.5 text-sm font-medium text-zinc-200 transition-[transform,background-color,border-color] duration-200 hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.98] hover:border-sky-500/60 hover:bg-zinc-800"
          >
            <MessageCircle size={16} className="text-sky-400" />
            <span>Hubungi Saya</span>
          </a>
        </div>
      </div>
    </section>
  );
}
