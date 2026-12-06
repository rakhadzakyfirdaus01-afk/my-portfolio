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
      className="relative scroll-mt-20 border-t border-[#c4d6e2] bg-transparent py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#145374]">
              04 / Proyek
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#102330] sm:text-4xl">
              Proyek Pilihan
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#375060]">
              Aplikasi web produksi yang sudah aktif online dan dapat dicoba langsung.
            </p>
          </div>

          {projects.length > 1 && (
            <div className="inline-flex items-center gap-1 rounded-lg border border-[#c4d6e2] bg-white p-1">
              {filterTabs.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-[44px] rounded-md px-4 text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-[#145374] text-white"
                        : "text-[#375060] hover:text-[#102330]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-10 space-y-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-xl border border-[#c4d6e2] bg-white"
            >
              <div className="grid lg:grid-cols-12">
                <div className="relative border-b border-[#c4d6e2] bg-[#e5eef4] lg:col-span-7 lg:border-r lg:border-b-0">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={`Tangkapan layar ${project.title}`}
                      width={1280}
                      height={800}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-md border border-[#c4d6e2] bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#102330]">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#145374]"
                    />
                    <span>Aktif Online</span>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <p className="font-mono text-xs text-[#375060]">
                      {project.caseStudy.company} &middot; {project.caseStudy.period}
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-semibold text-[#102330]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#375060]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#e5eef4] px-2.5 py-1 text-xs font-medium text-[#102330]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-[#e5eef4] pt-5">
                    <button
                      type="button"
                      onClick={() => openModal(project, "case-study")}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#145374] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0e3e58] active:bg-[#0a2f43]"
                    >
                      <BookOpen size={14} aria-hidden="true" />
                      <span>Studi Kasus</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openModal(project, "preview")}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#5c7c91] bg-white px-4 py-2 text-xs font-semibold text-[#102330] transition-colors hover:bg-[#e5eef4] active:bg-[#d7e5ee]"
                    >
                      <Eye size={14} aria-hidden="true" />
                      <span>Coba di Sini</span>
                    </button>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#c4d6e2] bg-[#f4f8fa] px-4 py-2 text-xs font-semibold text-[#102330] transition-colors hover:border-[#5c7c91] hover:bg-[#e5eef4]"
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

      <ProjectModal
        project={selectedProject}
        activeTab={modalTab}
        onTabChange={setModalTab}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
