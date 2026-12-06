import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-transparent pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          {/* Lokasi & Status Singkat (Polos, tanpa pil/titik dekoratif) */}
          <p className="font-mono text-xs font-medium text-[#3e524a]">
            Sidoarjo, Jawa Timur &middot; Siswa RPL SMK Antartika 2 Sidoarjo
          </p>

          {/* Judul Utama Editorial Solid Tanpa Gradasi AI */}
          <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-[#13211c] leading-[1.08] sm:text-6xl lg:text-[4.25rem]">
            Rakha Dzaky Firdaus
          </h1>

          <p className="mt-3 text-lg font-semibold text-[#1b5644] sm:text-xl">
            Web Developer
          </p>

          {/* Ringkasan Singkat Nyata */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3e524a]">
            Saya merancang dan membangun aplikasi web interaktif memakai HTML, CSS, JavaScript, Next.js, dan Supabase. Selama magang di PT DNA Jaya Group, saya mengerjakan web survei klien publik beserta dashboard admin internalnya.
          </p>

          {/* Aksi Utama dengan Hirarki Jelas */}
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="#proyek"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#1b5644] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#144335] active:bg-[#0f3429]"
            >
              Lihat Proyek
            </Link>

            <a
              href="/CV_Rakha_Dzaky_Firdaus.pdf"
              download="CV_Rakha_Dzaky_Firdaus.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#6b8579] bg-white px-5 py-2.5 text-sm font-semibold text-[#13211c] transition-colors hover:bg-[#e7ede8] active:bg-[#dce5df]"
            >
              Unduh CV (PDF)
            </a>

            <a
              href="https://wa.me/6281228358630?text=Halo%20Rakha,%20saya%20melihat%20portofolio%20Anda%20dan%20tertarik%20untuk%20berdiskusi."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center px-2 text-sm font-semibold text-[#1b5644] underline decoration-[#6b8579] underline-offset-4 transition-colors hover:text-[#144335] hover:decoration-[#144335]"
            >
              Hubungi via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
