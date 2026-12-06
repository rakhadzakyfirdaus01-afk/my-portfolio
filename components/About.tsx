import Link from "next/link";

export default function About() {
  return (
    <section
      id="tentang"
      className="relative scroll-mt-20 border-t border-[#c9d6ce] bg-transparent py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri: Potret Formal dengan Bingkai Editorial Matte */}
          <div className="mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:col-span-5 lg:mx-0">
            <figure className="rounded-xl border border-[#c9d6ce] bg-white p-3">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#e7ede8]">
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
                <span className="text-sm font-bold text-[#13211c]">
                  Rakha Dzaky Firdaus
                </span>
                <span className="font-mono text-xs text-[#3e524a]">
                  RPL · Sidoarjo
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Kolom Kanan: Cerita & Fokus Kerja (Struktur Garis Editorial, bukan grid kartu) */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium text-[#1b5644]">
              01 / Tentang
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#13211c] sm:text-4xl">
              Halo, saya Rakha.
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#3e524a]">
              <p>
                Saya siswa jurusan Rekayasa Perangkat Lunak (RPL) di SMK Antartika 2 Sidoarjo. Fokus utama saya adalah menulis antarmuka web yang bersih, cepat dibuka di ponsel maupun laptop, serta mudah dipahami pengguna.
              </p>
              <p>
                Saat menjalani magang di PT DNA Jaya Group, saya terbiasa mengerjakan halaman web untuk klien langsung, merapikan tampilan dashboard internal admin, dan menghubungkan data formulir secara langsung ke database Supabase.
              </p>
            </div>

            {/* Fokus Kemampuan Berbentuk Daftar Bergaris (Bukan Kartu Seragam) */}
            <dl className="mt-8 divide-y divide-[#c9d6ce] border-y border-[#c9d6ce]">
              <div className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="text-sm font-bold text-[#13211c] sm:col-span-4">
                  Pengembangan Frontend
                </dt>
                <dd className="text-sm text-[#3e524a] sm:col-span-8">
                  HTML5, CSS3, JavaScript, Next.js 16, React 19, TypeScript, dan Tailwind CSS untuk tampilan responsif di berbagai ukuran layar.
                </dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="text-sm font-bold text-[#13211c] sm:col-span-4">
                  Backend dan Database
                </dt>
                <dd className="text-sm text-[#3e524a] sm:col-span-8">
                  Supabase (PostgreSQL), Node.js, REST API, Prisma ORM, dan MySQL untuk penyimpanan serta pengelolaan data aplikasi.
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="#proyek"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#1b5644] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#144335] active:bg-[#0f3429]"
              >
                Lihat Proyek Pilihan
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
