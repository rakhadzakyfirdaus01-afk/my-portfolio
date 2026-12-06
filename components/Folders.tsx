"use client";

import { useState } from "react";

const FOLDERS = [
  {
    id: "client-web",
    title: "Aplikasi Web Klien",
    count: "1 Proyek",
    description:
      "Aplikasi web produksi yang dipakai langsung oleh klien dan terhubung ke database cloud.",
    items: [
      {
        name: "PT DNA Client Experience Survey",
        desc: "Web survei klien 5 tahap dengan unggah foto dan Supabase untuk PT DNA Jaya Group.",
      },
    ],
  },
  {
    id: "frontend",
    title: "Pengembangan Frontend",
    count: "4 Teknologi",
    description:
      "Pembangunan antarmuka web responsif dari HTML/CSS/JavaScript dasar hingga Next.js dan TypeScript.",
    items: [
      {
        name: "HTML5, CSS3, dan JavaScript",
        desc: "Fondasi halaman survei klien dan dashboard admin internal.",
      },
      {
        name: "Next.js 16 dan React 19",
        desc: "Arsitektur komponen terstruktur dan routing modern.",
      },
      {
        name: "Tailwind CSS dan Tata Letak Responsif",
        desc: "Keterbacaan rapi di layar ponsel, tablet, hingga desktop.",
      },
    ],
  },
  {
    id: "database-cloud",
    title: "Database dan Cloud",
    count: "3 Teknologi",
    description:
      "Pengaturan skema tabel, koneksi basis data relasional, dan deployment publik yang stabil.",
    items: [
      {
        name: "Supabase PostgreSQL",
        desc: "Konfigurasi tabel, relasi data survei, dan sinkronisasi real-time.",
      },
      {
        name: "Prisma ORM dan MySQL",
        desc: "Pemetaan data relasional untuk aplikasi backend Node.js.",
      },
      {
        name: "Vercel Deployment",
        desc: "Publikasi otomatis dari repositori GitHub ke domain online.",
      },
    ],
  },
];

export default function Folders() {
  const [activeId, setActiveId] = useState(FOLDERS[0].id);
  const activeFolder = FOLDERS.find((f) => f.id === activeId) ?? FOLDERS[0];

  return (
    <section className="border-t border-[#c9d6ce] bg-[#e7ede8]/55 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#1b5644]">
            03 / Kategori Kerja
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#13211c] sm:text-4xl">
            Kategori Portofolio
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#3e524a]">
            Pilih kategori untuk melihat daftar pekerjaan dan teknologi di dalamnya.
          </p>
        </div>

        {/* Tata Letak Direktori 2-Panel (Aksesibel lewat klik, sentuh, maupun keyboard) */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div
            className="space-y-2.5 lg:col-span-5"
            role="tablist"
            aria-label="Kategori portofolio"
          >
            {FOLDERS.map((folder, index) => {
              const isSelected = folder.id === activeId;
              return (
                <button
                  key={folder.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`folder-panel-${folder.id}`}
                  id={`folder-tab-${folder.id}`}
                  onClick={() => setActiveId(folder.id)}
                  className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                    isSelected
                      ? "border-[#1b5644] bg-[#1b5644] text-white"
                      : "border-[#c9d6ce] bg-white text-[#13211c] hover:border-[#6b8579] hover:bg-[#f3f6f3]"
                  }`}
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span
                      className={`font-mono text-xs shrink-0 ${
                        isSelected ? "text-[#eef6f2]" : "text-[#3e524a]"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span className="truncate text-sm font-bold">
                      {folder.title}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-xs ${
                      isSelected
                        ? "bg-white/15 text-white"
                        : "bg-[#e7ede8] text-[#3e524a]"
                    }`}
                  >
                    {folder.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panel Isi Folder Aktif */}
          <div
            id={`folder-panel-${activeFolder.id}`}
            role="tabpanel"
            aria-labelledby={`folder-tab-${activeFolder.id}`}
            className="rounded-xl border border-[#c9d6ce] bg-white p-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e7ede8] pb-4">
              <h3 className="text-xl font-bold text-[#13211c]">
                {activeFolder.title}
              </h3>
              <span className="font-mono text-xs text-[#1b5644]">
                {activeFolder.count}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#3e524a]">
              {activeFolder.description}
            </p>

            <ol className="mt-5 divide-y divide-[#e7ede8] border-t border-[#e7ede8]">
              {activeFolder.items.map((item, i) => (
                <li
                  key={item.name}
                  className="grid gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <div className="flex items-baseline gap-2.5 sm:col-span-5">
                    <span className="font-mono text-xs font-semibold text-[#1b5644]">
                      0{i + 1}
                    </span>
                    <span className="text-sm font-bold text-[#13211c]">
                      {item.name}
                    </span>
                  </div>
                  <p className="text-sm text-[#3e524a] sm:col-span-7">
                    {item.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
