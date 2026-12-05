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

  const hasAiProjects = projects.some((p) => p.tags.includes("Gemini AI"));

  const filteredProjects = projects.filter((p) => {
    if (filter === "ai") return p.tags.includes("Gemini AI");
    if (filter === "web") return p.tags.includes("Next.js") || p.tags.includes("JavaScript");
    return true;
  });

  const filterTabs = [
    { id: "all", label: "Semua Proyek" },
    ...(hasAiProjects ? [{ id: "ai", label: "AI Platform" }] : []),
    { id: "web", label: "Web App" },
  ];

  return (
    <section
      id="proyek"
      className="relative scroll-mt-24 py-24 border-t border-zinc-800/80 bg-transparent overflow-hidden"
    >
      {/* Topographic Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100 250 C 350 150, 750 400, 1250 250 S 1750 350, 2050 250" fill="none" stroke="#38bdf8" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-400">
            PORTFOLIO SHOWCASE
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Proyek Pilihan
          </h2>
          <p className="mt-2 text-sm text-zinc-400 max-w-xl mx-auto">
            Aplikasi web produksi yang telah saya kembangkan dan siap diakses langsung secara online.
          </p>

          {/* Segmented Filter Control (tampil jika lebih dari 1 proyek) */}
          {projects.length > 1 && (
            <div className="mt-8 inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/90 p-1 shadow-lg">
              {filterTabs.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors duration-200 ${
                      isActive
                        ? "bg-sky-600 text-white shadow-sm shadow-sky-500/25"
                        : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Projects Grid */}
        <div
          className={
            filteredProjects.length === 1
              ? "mx-auto max-w-2xl"
              : "grid gap-8 md:grid-cols-2"
          }
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/75 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1.5 hover:border-sky-500/50 hover:shadow-2xl hover:shadow-sky-500/10"
            >
              {/* Preview Image */}
              <div className="relative h-60 w-full overflow-hidden bg-zinc-950 sm:h-72 border-b border-zinc-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-950/90 border border-sky-500/30 text-[11px] font-semibold text-sky-400">
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                  <span>Live Online</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-xl font-bold text-white transition-colors group-hover:text-sky-400">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-zinc-700/80 bg-zinc-800/80 px-3 py-1 text-xs font-medium text-zinc-300 transition-colors group-hover:border-zinc-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-zinc-800/80 pt-5 mt-auto">
                  <button
                    type="button"
                    onClick={() => openModal(project, "case-study")}
                    className="inline-flex items-center gap-2 rounded-full border border-sky-500/40 bg-sky-950/50 px-4 py-2.5 text-xs font-semibold text-sky-300 transition-[transform,background-color,border-color] duration-200 hover:scale-[1.03] active:scale-[0.97] hover:border-sky-400 hover:bg-sky-900/50"
                  >
                    <BookOpen size={14} />
                    <span>Studi Kasus</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openModal(project, "preview")}
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800/90 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-[transform,background-color,color] duration-200 hover:scale-[1.03] active:scale-[0.97] hover:bg-zinc-700 hover:text-white"
                  >
                    <Eye size={14} />
                    <span>Coba di Sini</span>
                  </button>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-sky-600/20 transition-[transform,background-color] duration-200 hover:scale-[1.03] active:scale-[0.97] hover:bg-sky-500"
                  >
                    <span>Kunjungi Web</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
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
