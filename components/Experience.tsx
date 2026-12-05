import { GraduationCap, Briefcase } from "lucide-react";

export default function Experience() {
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
      period: "Juli – Agustus 2026",
      description:
        "Menjalani program magang pengembangan web untuk sistem survei kepuasan klien dan pengelolaan data internal perusahaan.",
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
            TIMELINE & BACKGROUND
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Pendidikan & Pengalaman
          </h2>
          <p className="mt-2 text-sm text-zinc-400 max-w-xl mx-auto">
            Jejak akademik dan rekam jejak pengembangan perangkat lunak yang telah saya jalani.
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

          {/* Kolom Kanan: Pengalaman & Proyek */}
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
      </div>
    </section>
  );
}
