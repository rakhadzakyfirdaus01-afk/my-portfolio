import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-transparent pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#375060]">
            Sidoarjo, Jawa Timur &middot; Siswa RPL SMK Antartika 2 Sidoarjo
          </p>

          <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-[#102330] leading-[1.08] sm:text-6xl lg:text-[4.25rem]">
            Rakha Dzaky Firdaus
          </h1>

          <p className="mt-3 text-lg font-semibold text-[#145374] sm:text-xl">
            Web Developer
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#375060]">
            Saya merancang dan membangun aplikasi web interaktif memakai HTML, CSS, JavaScript, Next.js, dan Supabase. Selama magang di PT DNA Jaya Group, saya mengerjakan web survei klien publik beserta dashboard admin internalnya.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="#proyek"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#145374] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3e58] active:bg-[#0a2f43]"
            >
              Lihat Proyek
            </Link>

            <a
              href="/Portofolio_Rakha_Dzaky_Firdaus.pdf"
              download="Portofolio_Rakha_Dzaky_Firdaus.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#145374] bg-white px-5 py-2.5 text-sm font-semibold text-[#145374] transition-colors hover:bg-[#e5eef4] active:bg-[#d7e5ee]"
            >
              Unduh Portofolio (PDF)
            </a>

            <a
              href="/CV_Rakha_Dzaky_Firdaus.pdf"
              download="CV_Rakha_Dzaky_Firdaus.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#5c7c91] bg-white px-5 py-2.5 text-sm font-semibold text-[#102330] transition-colors hover:bg-[#e5eef4] active:bg-[#d7e5ee]"
            >
              Unduh CV (PDF)
            </a>

            <a
              href="https://wa.me/6281228358630?text=Halo%20Rakha,%20saya%20melihat%20portofolio%20Anda%20dan%20tertarik%20untuk%20berdiskusi."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center px-2 text-sm font-semibold text-[#145374] underline decoration-[#5c7c91] underline-offset-4 transition-colors hover:text-[#0e3e58] hover:decoration-[#0e3e58]"
            >
              Hubungi via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
