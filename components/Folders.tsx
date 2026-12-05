"use client";

import { useState } from "react";
import { Globe, Layout, Database } from "lucide-react";

export default function Folders() {
  const [hoveredFolder, setHoveredFolder] = useState<number | null>(null);

  const folders = [
    {
      title: "Client Web Platform",
      count: "1 Proyek",
      icon: Globe,
      color: "border-sky-500/30 text-sky-400 bg-sky-500/10",
      description: "Aplikasi web produksi interaktif berbasis arsitektur modern dan integrasi database cloud.",
      items: [
        { name: "PT DNA Client Survey", desc: "Web survei klien & Supabase — PT DNA Jaya Group" },
      ],
    },
    {
      title: "Frontend Engineering",
      count: "4 Stack",
      icon: Layout,
      color: "border-blue-500/30 text-blue-400 bg-blue-500/10",
      description: "Arsitektur antarmuka modern yang cepat, interaktif, responsif, dan elegan.",
      items: [
        { name: "Next.js 16 & React 19", desc: "Server components & client hydration" },
        { name: "Tailwind CSS & Motion", desc: "Clean typography & crisp UI animation" },
      ],
    },
    {
      title: "Database & Cloud",
      count: "3 Teknologi",
      icon: Database,
      color: "border-cyan-500/30 text-cyan-400 bg-cyan-500/10",
      description: "Pengelolaan alur data relasional dengan Row-Level Security dan deployment cloud.",
      items: [
        { name: "Supabase PostgreSQL", desc: "RLS Policies & Custom PL/pgSQL Triggers" },
        { name: "Prisma ORM & MySQL", desc: "Schema migrations & relational mapping" },
        { name: "Vercel Continuous Deploy", desc: "Automated continuous cloud deployment" },
      ],
    },
  ];

  return (
    <section className="py-24 border-t border-zinc-800/80 bg-transparent">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-400">
            SHOWCASE VAULT
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
            Kategori Portofolio
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400">
            Arahkan kursor ke folder untuk melihat dokumen dan stack di dalamnya.
          </p>
        </div>

        {/* 3 Folders Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {folders.map((folder, idx) => {
            const Icon = folder.icon;
            const isHovered = hoveredFolder === idx;
            return (
              <div
                key={folder.title}
                onMouseEnter={() => setHoveredFolder(idx)}
                onMouseLeave={() => setHoveredFolder(null)}
                className="group relative cursor-pointer rounded-3xl border border-zinc-800 bg-zinc-900/75 p-6 flex flex-col justify-between transition-[transform,border-color,background-color,box-shadow] duration-200 hover:-translate-y-1.5 hover:border-sky-500/50 hover:bg-zinc-900 hover:shadow-2xl hover:shadow-sky-500/10"
              >
                <div>
                  {/* Folder Tab Header */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${folder.color} shadow-sm transition-transform duration-200 ${
                        isHovered ? "scale-110 -rotate-3" : ""
                      }`}
                    >
                      <Icon size={22} />
                    </div>
                    <span className="rounded-full border border-zinc-700 bg-zinc-800/80 px-3 py-1 text-[11px] font-mono text-zinc-300 group-hover:border-sky-500/30 group-hover:text-sky-400 transition-colors">
                      {folder.count}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                    {folder.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {folder.description}
                  </p>
                </div>

                {/* Tactile Stack Cards */}
                <div className="mt-8 space-y-2.5 pt-4 border-t border-zinc-800/80">
                  {folder.items.map((item, i) => (
                    <div
                      key={i}
                      style={{
                        transform: isHovered
                          ? `translateY(${-(i + 1) * 3}px) rotate(${i % 2 === 0 ? -1 : 1}deg)`
                          : "translateY(0px) rotate(0deg)",
                        borderColor: isHovered ? "rgba(56, 189, 248, 0.4)" : "rgba(39, 39, 42, 1)",
                      }}
                      className="rounded-xl border bg-zinc-950/80 p-3 shadow-md transition-[transform,border-color] duration-200"
                    >
                      <div className="text-xs font-semibold text-zinc-200 flex items-center justify-between">
                        <span>{item.name}</span>
                        <span className="text-[10px] text-sky-400 font-mono">0{i + 1}</span>
                      </div>
                      <div className="text-[11px] text-zinc-400 truncate mt-1">
                        {item.desc}
                      </div>
                    </div>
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
