import Link from "next/link";

export default function About() {
  return (
    <section
      id="tentang"
      className="relative scroll-mt-20 border-t border-[#c4d6e2] bg-transparent py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri: Potret Formal dengan Bingkai Editorial Matte */}
          <div className="mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:col-span-5 lg:mx-0">
            <figure className="rounded-xl border border-[#c4d6e2] bg-white p-3">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#e5eef4]">
                <img
                  src="/rakha.jpg"
                  alt="Foto formal Rakha Dzaky Firdaus"
                  width={480}
                  height={640}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-2 px-1">
                <span className="text-sm font-bold text-[#102330]">
                  Rakha Dzaky Firdaus
                </span>
                <span className="font-mono text-xs text-[#375060]">
                  RPL &middot; Sidoarjo
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Kolom Kanan: Cerita & Fokus Kerja */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium text-[#145374]">
              01 / Tentang
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#102330] sm:text-4xl">
              Halo, saya Rakha.
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#375060]">
              <p>
                Saya siswa jurusan Rekayasa Perangkat Lunak (RPL) di SMK Antartika 2 Sidoarjo. Fokus utama saya adalah menulis antarmuka web yang bersih, cepat dibuka di ponsel maupun laptop, serta mudah dipahami pengguna.
              </p>
              <p>
                Saat menjalani magang di PT DNA Jaya Group, saya terbiasa mengerjakan halaman web untuk klien langsung, merapikan tampilan dashboard internal admin, dan menghubungkan data formulir secara langsung ke database Supabase.
              </p>
            </div>

            <dl className="mt-8 divide-y divide-[#c4d6e2] border-y border-[#c4d6e2]">
              <div className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="text-sm font-bold text-[#102330] sm:col-span-4">
                  Pengembangan Frontend
                </dt>
                <dd className="text-sm text-[#375060] sm:col-span-8">
                  HTML5, CSS3, JavaScript, Next.js 16, React 19, TypeScript, dan Tailwind CSS untuk tampilan responsif di berbagai ukuran layar.
                </dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="text-sm font-bold text-[#102330] sm:col-span-4">
                  Backend dan Database
                </dt>
                <dd className="text-sm text-[#375060] sm:col-span-8">
                  Supabase (PostgreSQL), Node.js, REST API, Prisma ORM, dan MySQL untuk penyimpanan serta pengelolaan data aplikasi.
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="#proyek"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#145374] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3e58] active:bg-[#0a2f43]"
              >
                Lihat Proyek Pilihan
              </Link>
              <a
                href="/CV_Rakha_Dzaky_Firdaus.pdf"
                download="CV_Rakha_Dzaky_Firdaus.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#5c7c91] bg-white px-5 py-2.5 text-sm font-semibold text-[#102330] transition-colors hover:bg-[#e5eef4] active:bg-[#d7e5ee]"
              >
                Unduh CV (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
