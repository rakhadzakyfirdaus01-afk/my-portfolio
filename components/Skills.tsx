"use client";

import { useEffect, useState } from "react";

const SKILL_GROUPS = [
  {
    category: "Frontend",
    description:
      "Membangun antarmuka responsif, rapi, dan interaktif untuk perangkat desktop maupun mobile.",
    skills: ["HTML5 & CSS3", "JavaScript", "Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Backend dan Database",
    description:
      "Mengatur skema tabel, integrasi API, dan penyimpanan data relasional untuk aplikasi web.",
    skills: ["Supabase PostgreSQL", "Node.js", "REST API", "Prisma ORM", "MySQL"],
  },
  {
    category: "Alat dan Alur Kerja",
    description:
      "Pengelolaan versi kode, perbaikan tampilan antarmuka, dan deployment web ke cloud.",
    skills: ["Git & GitHub", "Vercel Deployment", "Responsive Design", "UI/UX Refinement", "API Integration"],
  },
];

export default function Skills() {
  const [eatenCount, setEatenCount] = useState(0);

  useEffect(() => {
    const onAte = (ev: Event) => {
      const customEv = ev as CustomEvent<{ count?: number }>;
      if (typeof customEv.detail?.count === "number") {
        setEatenCount(customEv.detail.count);
      }
    };
    window.addEventListener("megalodon-ate", onAte);
    return () => window.removeEventListener("megalodon-ate", onAte);
  }, []);

  const feedMegalodon = (text?: string, clientX?: number, clientY?: number) => {
    window.dispatchEvent(
      new CustomEvent("megalodon-feed", { detail: { text, clientX, clientY } })
    );
  };

  return (
    <section
      id="keahlian"
      className="relative z-10 scroll-mt-20 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri: Judul & Kontrol Interaktif Megalodon */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium text-[#8ed5ea]">
              05 / Keahlian
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#edf5f9] sm:text-4xl">
              Teknologi dan Keahlian
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#b8d2e0]">
              Bahasa pemrograman, framework, dan perangkat kerja yang saya pakai sehari-hari. Klik label keahlian atau area laut di sekitar bagian ini untuk memberi makan Megalodon.
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={(e) => feedMegalodon(undefined, e.clientX, e.clientY)}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#5a92ae] bg-[#133d54] px-4 py-2 text-xs font-semibold text-[#edf5f9] transition-colors hover:border-[#8ed5ea] hover:bg-[#194b66] active:bg-[#0d2f42]"
                title="Klik tombol atau klik area laut untuk memberi makan huruf kecil ke Megalodon"
              >
                <svg
                  width="16"
                  height="14"
                  viewBox="0 0 18 14"
                  fill="none"
                  aria-hidden="true"
                  className="text-[#8ed5ea]"
                >
                  <path
                    d="M2 13 C 4 6, 9 2, 13 1 C 12 6, 13 10, 16 13 Z"
                    fill="currentColor"
                  />
                </svg>
                <span>Beri Makan Megalodon</span>
                <span className="rounded bg-[#081e2d] px-2 py-0.5 font-mono text-xs text-[#8ed5ea]">
                  {eatenCount}
                </span>
              </button>
            </div>
          </div>

          {/* Kolom Kanan: Daftar Baris Bergaris */}
          <div className="lg:col-span-8 divide-y divide-[#26536b] border-y border-[#26536b]">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="py-6 first:pt-2">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-lg font-bold text-[#edf5f9]">
                    {group.category}
                  </h3>
                  <span className="font-mono text-xs text-[#b8d2e0]">
                    {group.skills.length} item
                  </span>
                </div>

                <p className="mt-1.5 text-sm text-[#b8d2e0]">
                  {group.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <button
                      type="button"
                      key={skill}
                      onClick={(e) => feedMegalodon(skill, e.clientX, e.clientY)}
                      onMouseEnter={(e) => feedMegalodon(skill, e.clientX, e.clientY)}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-[#5a92ae] bg-[#133d54] px-3.5 py-2 text-xs font-medium text-[#edf5f9] transition-colors hover:border-[#8ed5ea] hover:bg-[#194b66] hover:text-[#8ed5ea] active:bg-[#081e2d]"
                      title={`Lempar huruf dari ${skill} untuk Megalodon`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
