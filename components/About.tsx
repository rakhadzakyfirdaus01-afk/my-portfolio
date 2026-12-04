import { MessageCircle, ArrowRight, Code2, Cpu, Database, Download } from "lucide-react";
import Link from "next/link";

export default function About() {
  return (
    <section
      id="tentang"
      className="relative scroll-mt-24 py-24 border-t border-zinc-800/80 bg-transparent overflow-hidden"
    >
      {/* Topographic Lines (Static SVG) */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100 150 C 300 50, 700 300, 1200 150 S 1700 250, 2000 150" fill="none" stroke="#38bdf8" strokeWidth="1.2" />
          <path d="M-100 300 C 400 200, 800 450, 1300 300 S 1800 400, 2100 300" fill="none" stroke="#38bdf8" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-400">
            ABOUT ME
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Tentang Saya
          </h2>
        </div>

        {/* 3-Column Layout: Left Text - Center Photo - Right Focus */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Kolom Kiri: Bio & Cerita */}
          <div className="space-y-5 lg:col-span-4 text-center lg:text-left">
            <h3 className="text-2xl font-bold text-white">
              Halo, Saya <span className="text-sky-400">Rakha</span> 👋
            </h3>
            <p className="text-sm leading-relaxed text-zinc-300">
              Siswa jurusan Rekayasa Perangkat Lunak (RPL) di SMK Antartika 2 Sidoarjo dengan minat mendalam pada rekayasa perangkat lunak dan arsitektur web modern.
            </p>
            <p className="text-sm leading-relaxed text-zinc-400">
              Saya senang memecahkan masalah melalui kode yang rapi, terstruktur, serta membangun pengalaman digital yang nyata, interaktif, dan mudah digunakan orang banyak.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 justify-center lg:justify-start">
              <a
                href="/CV_Rakha_Dzaky_Firdaus.pdf"
                download="CV_Rakha_Dzaky_Firdaus.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-sky-500/50 bg-sky-950/50 px-5 py-2.5 text-xs font-semibold text-sky-300 shadow-md transition-[transform,background-color,border-color] duration-200 hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.98] hover:border-sky-400 hover:bg-sky-900/50"
              >
                <Download size={14} className="text-sky-400" />
                <span>Unduh CV (PDF)</span>
              </a>

              <a
                href="https://wa.me/6281228358630?text=Halo%20Rakha,%20saya%20tertarik%20berdiskusi%20denganmu."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/90 px-5 py-2.5 text-xs font-semibold text-zinc-200 shadow-md transition-[transform,background-color,border-color,color] duration-200 hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.98] hover:border-sky-500 hover:text-white"
              >
                <MessageCircle size={14} className="text-sky-400" />
                <span>Kirim Pesan WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Kolom Tengah: Foto Portrait Rakha */}
          <div className="mx-auto w-full max-w-xs lg:col-span-4">
            <div className="relative group transition-transform duration-300 hover:-translate-y-1.5">
              {/* Static Soft Aura Glow */}
              <div
                className="pointer-events-none absolute -inset-4 rounded-3xl opacity-75"
                style={{
                  background:
                    "radial-gradient(circle at 50% 45%, rgba(56,189,248,0.22), transparent 72%)",
                }}
              />

              <div className="relative overflow-hidden rounded-3xl border border-zinc-700/90 bg-zinc-900/95 p-3 shadow-2xl">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-zinc-950">
                  <img
                    src="/rakha.jpg"
                    alt="Rakha Dzaky Firdaus"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-transparent to-transparent opacity-60" />
                </div>

                {/* Caption Bar */}
                <div className="mt-3.5 px-2 pb-1 text-center">
                  <div className="text-sm font-bold text-white tracking-wide">
                    Rakha Dzaky Firdaus
                  </div>
                  <div className="text-[11px] text-sky-400 font-medium mt-0.5">
                    Fullstack & AI Web Developer
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Fokus Keahlian Utama */}
          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4 transition-[transform,border-color,background-color] duration-200 hover:translate-x-1.5 hover:border-sky-500/50 hover:bg-zinc-900">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-600/10 text-sky-400 border border-sky-500/20">
                  <Code2 size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Frontend Architecture</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Next.js 16, React 19, TypeScript, & Tailwind</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4 transition-[transform,border-color,background-color] duration-200 hover:translate-x-1.5 hover:border-blue-500/50 hover:bg-zinc-900">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-400 border border-blue-500/20">
                  <Cpu size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">AI Model Integration</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Google Gemini AI API, Chatbot & Prompts</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4 transition-[transform,border-color,background-color] duration-200 hover:translate-x-1.5 hover:border-cyan-500/50 hover:bg-zinc-900">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-600/10 text-cyan-400 border border-cyan-500/20">
                  <Database size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Backend & Database</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Node.js REST API, Prisma ORM, MySQL</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-center lg:justify-start">
              <Link
                href="#proyek"
                className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-sky-600/25 transition-[transform,background-color] duration-200 hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.98] hover:bg-sky-500"
              >
                <span>Lihat Portofolio Proyek</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
