"use client";

import { useEffect, useState } from "react";
import { Code2, Server, Wrench } from "lucide-react";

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

  const skillGroups = [
    {
      category: "Frontend Architecture",
      icon: Code2,
      description: "Pengembangan antarmuka yang responsif, interaktif, dan optimal di berbagai perangkat.",
      skills: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "HTML5 & CSS3"],
    },
    {
      category: "Backend & Database",
      icon: Server,
      description: "Arsitektur server terstruktur, integrasi REST API, dan perancangan database relasional.",
      skills: ["Node.js", "RESTful API", "Prisma ORM", "MySQL", "Supabase PostgreSQL"],
    },
    {
      category: "AI, Tools & Workflow",
      icon: Wrench,
      description: "Peralatan integrasi kecerdasan buatan, kontrol versi Git, dan otomasi deployment cloud.",
      skills: ["Google Gemini API", "Git & GitHub", "Vercel Deployment", "Responsive Design", "API Integration"],
    },
  ];

  return (
    <section
      id="keahlian"
      className="relative z-10 scroll-mt-24 py-24 border-t border-zinc-800/80 bg-transparent"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            TECHNICAL CAPABILITIES
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Teknologi & Keahlian
          </h2>
          <p className="mt-2 text-sm text-zinc-400 max-w-xl mx-auto">
            Kumpulan bahasa pemrograman, framework, dan peralatan yang biasa saya gunakan dalam membangun produk digital.
          </p>

          {/* Tombol Interaktif Megalodon */}
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={(e) => feedMegalodon(undefined, e.clientX, e.clientY)}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-[#041529]/90 px-4 py-1.5 text-xs font-medium text-cyan-300 shadow-md transition-[transform,border-color,background-color] duration-200 hover:scale-[1.04] active:scale-[0.96] hover:border-cyan-400 hover:bg-[#07203d]"
              title="Klik tombol atau klik area laut untuk memberi makan huruf kecil ke Megalodon"
            >
              <span>🦈 Beri Makan Megalodon</span>
              <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 font-mono text-[11px] text-cyan-200">
                {eatenCount}
              </span>
            </button>
          </div>
        </div>

        {/* 3 Columns */}
        <div className="grid gap-8 md:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.category}
                className="flex flex-col justify-between rounded-3xl border border-zinc-800/90 bg-zinc-900/75 p-6 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1.5 hover:border-zinc-700 hover:bg-zinc-900/90"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-600/10 border border-cyan-500/20 text-cyan-400">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white">
                    {group.category}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {group.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-zinc-800/80">
                  {group.skills.map((skill) => (
                    <button
                      type="button"
                      key={skill}
                      onClick={(e) => feedMegalodon(skill, e.clientX, e.clientY)}
                      onMouseEnter={(e) => feedMegalodon(skill, e.clientX, e.clientY)}
                      className="rounded-full border border-zinc-700/80 bg-zinc-800/80 px-3 py-1 text-xs font-medium text-zinc-200 transition-colors hover:border-cyan-500/50 hover:text-cyan-300 cursor-pointer"
                      title={`Lempar huruf dari "${skill}" untuk Megalodon`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
