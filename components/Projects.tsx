"use client";

import { useState } from "react";
import { projects, Project } from "@/data/projects";
import ProjectModal, { ProjectModalTab } from "./ProjectModal";
import { Eye, ArrowUpRight, BookOpen } from "lucide-react";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalTab, setModalTab] = useState<ProjectModalTab>("case-study");
  const [filter, setFilter] = useState("all");

  const openModal = (project: Project, tab: ProjectModalTab) => {
    setModalTab(tab);
    setSelectedProject(project);
  };

  const filteredProjects = projects.filter((p) => {
    if (filter === "web") return p.tags.includes("Next.js") || p.tags.includes("JavaScript");
    return true;
  });

  const filterTabs = [
    { id: "all", label: "Semua Proyek" },
    { id: "web", label: "Web App" },
  ];

  return (
    <section
      id="proyek"
      className="relative scroll-mt-20 border-t border-[#c9d6ce] bg-transparent py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header Bagian */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#1b5644]">
              04 / Proyek
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#13211c] sm:text-4xl">
              Proyek Pilihan
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#3e524a]">
              Aplikasi web produksi yang sudah aktif online dan dapat dicoba langsung.
            </p>
          </div>

          {projects.length > 1 && (
            <div className="inline-flex items-center gap-1 rounded-lg border border-[#c9d6ce] bg-white p-1">
              {filterTabs.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-[44px] rounded-md px-4 text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-[#1b5644] text-white"
                        : "text-[#3e524a] hover:text-[#13211c]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Tampilan Proyek Utama (Horizontal Feature Showcase Penuh) */}
        <div className="mt-10 space-y-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-xl border border-[#c9d6ce] bg-white"
            >
              <div className="grid lg:grid-cols-12">
                {/* Pratinjau Aplikasi */}
                <div className="relative border-b border-[#c9d6ce] bg-[#e7ede8] lg:col-span-7 lg:border-r lg:border-b-0">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={`Tangkapan layar ${project.title}`}
                      width={1280}
                      height={800}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  {/* Status Live Nyata (situs aktif di pt-dna-survey.vercel.app) */}
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-md border border-[#c9d6ce] bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#13211c]">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#1b5644]"
                    />
                    <span>Aktif Online</span>
                  </div>
                </div>

                {/* Deskripsi & Aksi */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <p className="font-mono text-xs text-[#3e524a]">
                      {project.caseStudy.company} &middot; {project.caseStudy.period}
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-semibold text-[#13211c]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#3e524a]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#e7ede8] px-2.5 py-1 text-xs font-medium text-[#13211c]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 3 Aksi Nyata */}
                  <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-[#e7ede8] pt-5">
                    <button
                      type="button"
                      onClick={() => openModal(project, "case-study")}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1b5644] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#144335] active:bg-[#0f3429]"
                    >
                      <BookOpen size={14} aria-hidden="true" />
                      <span>Studi Kasus</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openModal(project, "preview")}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#6b8579] bg-white px-4 py-2 text-xs font-semibold text-[#13211c] transition-colors hover:bg-[#e7ede8] active:bg-[#dce5df]"
                    >
                      <Eye size={14} aria-hidden="true" />
                      <span>Coba di Sini</span>
                    </button>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#c9d6ce] bg-[#f3f6f3] px-4 py-2 text-xs font-semibold text-[#13211c] transition-colors hover:border-[#6b8579] hover:bg-[#e7ede8]"
                    >
                      <span>Kunjungi Web</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal Interaktif (Tab Studi Kasus & Live Preview) */}
      <ProjectModal
        project={selectedProject}
        activeTab={modalTab}
        onTabChange={setModalTab}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
