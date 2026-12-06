"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ZoomIn, Download, X } from "lucide-react";

export default function Experience() {
  const [certOpen, setCertOpen] = useState(false);

  useEffect(() => {
    if (!certOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCertOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [certOpen]);

  const activities = [
    "Membuat halaman web survei klien interaktif menggunakan HTML, CSS, dan JavaScript.",
    "Membuat dashboard admin yang digunakan khusus oleh admin untuk mengelola data survei.",
    "Melakukan konfigurasi dan pengaturan database menggunakan Supabase.",
    "Memperbaiki serta menyempurnakan desain tampilan pada web klien dan dashboard admin.",
  ];

  return (
    <section
      id="pendidikan"
      className="relative scroll-mt-20 border-t border-[#c4d6e2] bg-transparent py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#145374]">
            02 / Pendidikan dan Magang
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#102330] sm:text-4xl">
            Pendidikan, Pengalaman, dan Sertifikat
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#375060]">
            Riwayat pendidikan kejuruan, kegiatan magang harian, dan bukti penyelesaian program magang resmi.
          </p>
        </div>

        {/* Grid 2 Kolom Tidak Seragam: Pendidikan (5 kol) & Pengalaman Magang (7 kol) */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <article className="rounded-xl border border-[#c4d6e2] bg-white p-6 lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5eef4] pb-3">
                <span className="text-xs font-semibold text-[#145374]">
                  Pendidikan Formal
                </span>
                <span className="font-mono text-xs text-[#375060]">
                  2024 - Sekarang
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-[#102330]">
                SMK Antartika 2 Sidoarjo
              </h3>
              <p className="mt-1 text-sm font-medium text-[#375060]">
                Rekayasa Perangkat Lunak (RPL)
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#375060]">
                Fokus pembelajaran pada pemrograman web, pemrograman berorientasi objek, perancangan basis data relasional (SQL), serta pengujian perangkat lunak.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-[#e5eef4] pt-4">
              {["Web Programming", "Next.js", "TypeScript", "Database Systems"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-[#e5eef4] px-2.5 py-1 text-xs font-medium text-[#102330]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>

          <article className="rounded-xl border border-[#c4d6e2] bg-white p-6 lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5eef4] pb-3">
                <span className="text-xs font-semibold text-[#145374]">
                  Pengalaman Magang (PKL)
                </span>
                <span className="font-mono text-xs text-[#375060]">
                  20 Juli - 4 Desember 2026
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-[#102330]">
                PT DNA Jaya Group
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#145374]">
                Web Developer Intern
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#375060]">
                Menyelesaikan program magang pengembangan web dengan hasil &ldquo;SANGAT BAIK&rdquo; (Nomor Sertifikat 004A/MGG/DNA/XII/2026). Kegiatan harian selama magang meliputi:
              </p>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#102330]">
                {activities.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#145374] mt-0.5 shrink-0">
                      0{i + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-[#e5eef4] pt-4">
              {["HTML5", "CSS3", "JavaScript", "Supabase", "Vercel"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-[#e5eef4] px-2.5 py-1 text-xs font-medium text-[#102330]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        </div>

        {/* Sertifikat Magang Resmi */}
        <div className="mt-8 rounded-xl border border-[#c4d6e2] bg-[#e5eef4] p-5 sm:p-7">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setCertOpen(true)}
                className="group relative block w-full overflow-hidden rounded-lg border border-[#4f6e82] bg-[#102330] text-left"
                aria-label="Perbesar Sertifikat Magang PT DNA Jaya Group"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="/sertifikat-magang-dna.jpg"
                    alt="Sertifikat Magang PT DNA Jaya Group atas nama Rakha Dzaky Firdaus"
                    width={1024}
                    height={768}
                    className="h-full w-full object-cover brightness-[1.15] contrast-[1.06] transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-[#0e3449]/95 px-3 py-1.5 text-xs font-semibold text-[#edf5f9]">
                    <ZoomIn size={14} aria-hidden="true" />
                    <span>Perbesar</span>
                  </span>
                </div>
              </button>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-white border border-[#c4d6e2] px-2.5 py-1 text-xs font-semibold text-[#102330]">
                  Sertifikat Magang Resmi
                </span>
                <span className="rounded-md bg-[#f5ebd8] border border-[#d6be96] px-2.5 py-1 text-xs font-semibold text-[#734210]">
                  Predikat: SANGAT BAIK
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#102330]">
                  Sertifikat Penyelesaian Magang, PT DNA Jaya Group
                </h3>
                <p className="mt-1 font-mono text-xs text-[#375060]">
                  Nomor: 004A/MGG/DNA/XII/2026 &middot; Sidoarjo, 04 Desember 2026
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#375060]">
                Diberikan kepada <strong className="font-semibold text-[#102330]">Rakha Dzaky Firdaus</strong> atas penyelesaian program magang pada posisi Web Developer Intern di PT DNA Jaya Group periode 20 Juli sampai 4 Desember 2026 dengan hasil SANGAT BAIK, disahkan oleh Putri Lestari selaku Direktur PT DNA Jaya Group.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setCertOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#145374] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3e58] active:bg-[#0a2f43]"
                >
                  <ZoomIn size={15} aria-hidden="true" />
                  <span>Lihat Sertifikat Penuh</span>
                </button>

                <a
                  href="/sertifikat-magang-dna.jpg"
                  download="Sertifikat_Magang_Rakha_Dzaky_Firdaus.jpg"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#4f6e82] bg-white px-5 py-2.5 text-sm font-semibold text-[#102330] transition-colors hover:bg-[#f4f8fa] active:bg-[#d7e5ee]"
                >
                  <Download size={15} aria-hidden="true" />
                  <span>Unduh Sertifikat</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal Sertifikat via Portal di atas Navbar */}
      {certOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-3 sm:p-6"
            onClick={() => setCertOpen(false)}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#26536b] bg-[#0e3449]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#26536b] bg-[#081e2d] px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  <h4
                    id="cert-modal-title"
                    className="truncate text-sm font-bold text-[#edf5f9] sm:text-base"
                  >
                    Sertifikat Magang, PT DNA Jaya Group
                  </h4>
                  <p className="truncate font-mono text-xs text-[#b8d2e0]">
                    No. 004A/MGG/DNA/XII/2026 &middot; Hasil: SANGAT BAIK
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href="/sertifikat-magang-dna.jpg"
                    download="Sertifikat_Magang_Rakha_Dzaky_Firdaus.jpg"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#145374] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#1c668c]"
                  >
                    <Download size={14} aria-hidden="true" />
                    <span className="hidden sm:inline">Unduh</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setCertOpen(false)}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#5a92ae] bg-[#133d54] text-[#edf5f9] transition-colors hover:bg-[#1b4e69]"
                    aria-label="Tutup tampilan sertifikat"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex flex-1 items-center justify-center overflow-auto bg-[#071925] p-3 sm:p-5">
                <img
                  src="/sertifikat-magang-dna.jpg"
                  alt="Sertifikat Magang PT DNA Jaya Group atas nama Rakha Dzaky Firdaus"
                  width={1024}
                  height={768}
                  className="max-h-[75vh] w-auto max-w-full rounded-lg border border-[#26536b] object-contain brightness-[1.14] contrast-[1.06]"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
