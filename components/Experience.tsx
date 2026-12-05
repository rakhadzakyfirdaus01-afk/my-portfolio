"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { GraduationCap, Briefcase, Award, ZoomIn, Download, X } from "lucide-react";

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

  const education = [
    {
      institution: "SMK Antartika 2 Sidoarjo",
      period: "2024 – Sekarang",
      degree: "Rekayasa Perangkat Lunak (RPL)",
      badgeType: "Vocational High School",
      description:
        "Fokus pembelajaran pada arsitektur web modern, pemrograman berorientasi objek, basis data relasional (SQL), serta implementasi algoritma dan pengujian perangkat lunak.",
      tags: ["Web Programming", "Next.js", "TypeScript", "Database Systems"],
    },
  ];

  const experience = [
    {
      title: "PT DNA Jaya Group",
      role: "Web Developer Intern (Magang / PKL)",
      badge: "Magang / PKL",
      period: "20 Juli – 4 Desember 2026",
      description:
        "Menyelesaikan program magang pengembangan web di PT DNA Jaya Group dengan hasil \"SANGAT BAIK\" (Sertifikat No. 004A/MGG/DNA/XII/2026).",
      activities: [
        "Membuat halaman web survei klien interaktif menggunakan HTML, CSS, dan JavaScript.",
        "Membuat dashboard admin yang digunakan khusus oleh admin untuk mengelola data survei.",
        "Melakukan konfigurasi dan pengaturan database menggunakan Supabase.",
        "Memperbaiki serta menyempurnakan desain tampilan pada web klien dan dashboard admin.",
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Supabase", "Vercel"],
    },
  ];

  return (
    <section
      id="pendidikan"
      className="relative scroll-mt-24 py-24 border-t border-zinc-800/80 bg-transparent"
    >
      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-400">
            TIMELINE &amp; CREDENTIALS
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Pendidikan, Pengalaman &amp; Sertifikat
          </h2>
          <p className="mt-2 text-sm text-zinc-400 max-w-xl mx-auto">
            Jejak akademik, kegiatan magang, dan sertifikasi resmi pengembangan perangkat lunak yang telah saya selesaikan.
          </p>
        </div>

        {/* 2-Column Grid: Left Education - Right Experience */}
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Kolom Kiri: Pendidikan */}
          <div>
            <div className="flex items-center gap-2.5 mb-8">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-600/15 text-sky-400">
                <GraduationCap size={20} />
              </div>
              <h3 className="text-xl font-bold text-white">Pendidikan Formal</h3>
            </div>

            <div className="relative border-l border-zinc-800 ml-4 pl-6 space-y-8">
              {education.map((edu, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute -left-[31px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 border-2 border-sky-500 text-[10px] font-bold text-sky-400">
                    {idx + 1}
                  </div>

                  <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/70 p-5 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-zinc-700 hover:shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-sky-600/10 border border-sky-500/20 px-3 py-0.5 text-xs font-semibold text-sky-400">
                        {edu.period}
                      </span>
                      <span className="text-xs text-zinc-500 font-mono">{edu.badgeType}</span>
                    </div>

                    <h4 className="mt-3 text-lg font-bold text-white">
                      {edu.institution}
                    </h4>
                    <p className="text-xs font-semibold text-zinc-300 mt-0.5">
                      {edu.degree}
                    </p>

                    <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                      {edu.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-zinc-800">
                      {edu.tags.map((t) => (
                        <span key={t} className="rounded-md bg-zinc-800/80 px-2 py-0.5 text-[11px] text-zinc-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Kolom Kanan: Pengalaman Magang */}
          <div>
            <div className="flex items-center gap-2.5 mb-8">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-600/15 text-cyan-400">
                <Briefcase size={20} />
              </div>
              <h3 className="text-xl font-bold text-white">Pengalaman Magang</h3>
            </div>

            <div className="relative border-l border-zinc-800 ml-4 pl-6 space-y-6">
              {experience.map((exp, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute -left-[31px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 border-2 border-cyan-500 text-[10px] font-bold text-cyan-400">
                    {idx + 1}
                  </div>

                  <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/70 p-5 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-zinc-700 hover:shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-cyan-600/10 border border-cyan-500/20 px-2.5 py-0.5 text-xs font-semibold text-cyan-400">
                        {exp.badge}
                      </span>
                      <span className="text-xs text-zinc-500 font-mono">{exp.period}</span>
                    </div>

                    <h4 className="mt-3 text-base font-bold text-white">
                      {exp.title}
                    </h4>
                    <p className="text-xs text-cyan-400 font-medium">
                      {exp.role}
                    </p>

                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {exp.description}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-zinc-300">
                      {exp.activities.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-zinc-800">
                      {exp.tags.map((t) => (
                        <span key={t} className="rounded-md bg-zinc-800/80 px-2 py-0.5 text-[11px] text-zinc-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sertifikat Magang Resmi */}
        <div className="mt-14">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
              <Award size={20} />
            </div>
            <h3 className="text-xl font-bold text-white">Sertifikat Magang Resmi</h3>
          </div>

          <div className="overflow-hidden rounded-3xl border border-zinc-800/90 bg-zinc-900/75 p-5 sm:p-6 transition-[border-color,box-shadow] duration-200 hover:border-sky-500/40 hover:shadow-2xl hover:shadow-sky-500/10">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              {/* Thumbnail Sertifikat (Klik untuk Zoom Penuh) */}
              <div className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() => setCertOpen(true)}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-zinc-700/80 bg-zinc-950 text-left focus:outline-none focus:ring-2 focus:ring-sky-500"
                  aria-label="Perbesar Sertifikat Magang PT DNA Jaya Group"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src="/sertifikat-magang-dna.jpg"
                      alt="Sertifikat Magang PT DNA Jaya Group — Rakha Dzaky Firdaus"
                      className="h-full w-full object-cover brightness-[1.12] contrast-[1.06] transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 flex items-end justify-center pb-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950/90 border border-sky-500/40 px-3 py-1 text-xs font-semibold text-sky-300">
                        <ZoomIn size={13} />
                        <span>Klik untuk perbesar</span>
                      </span>
                    </div>
                  </div>
                </button>
              </div>

              {/* Detail Sertifikat */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300">
                    Sertifikat Magang
                  </span>
                  <span className="rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
                    Predikat: SANGAT BAIK
                  </span>
                </div>

                <div>
                  <h4 className="text-lg sm:text-xl font-bold text-white">
                    Sertifikat Penyelesaian Magang — PT DNA Jaya Group
                  </h4>
                  <p className="mt-1 text-xs font-mono text-zinc-400">
                    Nomor: 004A/MGG/DNA/XII/2026 &bull; Sidoarjo, 04 Desember 2026
                  </p>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-zinc-300">
                  Diberikan kepada <span className="font-semibold text-white">Rakha Dzaky Firdaus</span> atas
                  penyelesaian program magang pada posisi <span className="font-semibold text-sky-300">Web Developer Intern</span>{" "}
                  di PT DNA Jaya Group (20 Juli 2026 – 4 Desember 2026) dengan hasil{" "}
                  <span className="font-semibold text-amber-300">&ldquo;SANGAT BAIK&rdquo;</span>, disahkan oleh
                  Putri Lestari selaku Direktur PT DNA Jaya Group.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setCertOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-sky-600/20 transition-[transform,background-color] duration-200 hover:scale-[1.03] active:scale-[0.97] hover:bg-sky-500"
                  >
                    <ZoomIn size={14} />
                    <span>Lihat Sertifikat Penuh</span>
                  </button>

                  <a
                    href="/sertifikat-magang-dna.jpg"
                    download="Sertifikat_Magang_Rakha_Dzaky_Firdaus.jpg"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800/90 px-5 py-2.5 text-xs font-semibold text-zinc-200 transition-[transform,background-color,border-color] duration-200 hover:scale-[1.03] active:scale-[0.97] hover:border-sky-500/50 hover:bg-zinc-700 hover:text-white"
                  >
                    <Download size={14} />
                    <span>Unduh Sertifikat</span>
                  </a>
                </div>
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
            aria-label="Tampilan Penuh Sertifikat Magang"
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-3 sm:p-6"
            onClick={() => setCertOpen(false)}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-sky-900/60 bg-[#081324] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-zinc-800 bg-[#050d1a] px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  <h4 className="truncate text-sm font-bold text-white sm:text-base">
                    Sertifikat Magang — PT DNA Jaya Group
                  </h4>
                  <p className="text-[11px] font-mono text-zinc-400">
                    No. 004A/MGG/DNA/XII/2026 &bull; Hasil: SANGAT BAIK
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href="/sertifikat-magang-dna.jpg"
                    download="Sertifikat_Magang_Rakha_Dzaky_Firdaus.jpg"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-sky-500"
                  >
                    <Download size={13} />
                    <span className="hidden sm:inline">Unduh</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setCertOpen(false)}
                    className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                    aria-label="Tutup tampilan sertifikat"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto bg-zinc-950 p-3 sm:p-5 flex items-center justify-center">
                <img
                  src="/sertifikat-magang-dna.jpg"
                  alt="Sertifikat Magang PT DNA Jaya Group — Rakha Dzaky Firdaus"
                  className="max-h-[76vh] w-auto max-w-full rounded-lg border border-zinc-800 object-contain brightness-[1.12] contrast-[1.06]"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
