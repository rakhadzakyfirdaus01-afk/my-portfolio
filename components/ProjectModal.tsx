"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import {
  X,
  ExternalLink,
  Globe,
  BookOpen,
  Eye,
  Building2,
  Calendar,
  UserCheck,
  Target,
  AlertCircle,
  CheckCircle2,
  Wrench,
  Layers,
  Sparkles,
} from "lucide-react";
import { Project } from "@/data/projects";

export type ProjectModalTab = "case-study" | "preview";

interface ProjectModalProps {
  project: Project | null;
  activeTab: ProjectModalTab;
  onTabChange: (tab: ProjectModalTab) => void;
  onClose: () => void;
}

export default function ProjectModal({
  project,
  activeTab,
  onTabChange,
  onClose,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project || typeof document === "undefined") return null;

  const { caseStudy } = project;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-2.5 sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-sky-900/60 bg-[#081324] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="border-b border-zinc-800/90 bg-[#050d1a] px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-400">
                {activeTab === "case-study" ? <BookOpen size={17} /> : <Globe size={17} />}
              </div>
              <div className="min-w-0">
                <h3
                  id="project-modal-title"
                  className="truncate text-sm font-bold text-white sm:text-base"
                >
                  {project.title}
                </h3>
                <p className="hidden truncate text-xs text-zinc-400 sm:block font-mono">
                  {project.liveUrl}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-sky-500"
              >
                <span className="hidden sm:inline">Buka Tab Baru</span>
                <span className="sm:hidden">Buka</span>
                <ExternalLink size={12} />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                aria-label="Tutup modal"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Tab Switcher: Studi Kasus | Live Preview */}
          <div className="mt-3 flex items-center gap-2" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "case-study"}
              onClick={() => onTabChange("case-study")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === "case-study"
                  ? "bg-sky-600 text-white shadow-sm shadow-sky-600/30"
                  : "border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-zinc-700 hover:text-white"
              }`}
            >
              <BookOpen size={13} />
              <span>Studi Kasus</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "preview"}
              onClick={() => onTabChange("preview")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === "preview"
                  ? "bg-sky-600 text-white shadow-sm shadow-sky-600/30"
                  : "border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-zinc-700 hover:text-white"
              }`}
            >
              <Eye size={13} />
              <span>Live Preview</span>
            </button>
          </div>
        </div>

        {/* Body Content */}
        {activeTab === "case-study" ? (
          <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-7 sm:py-6 space-y-6">
            {/* Ringkasan Meta Proyek / Magang */}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/70 p-4">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-sky-400">
                  <Building2 size={13} />
                  <span>Perusahaan</span>
                </div>
                <div className="mt-1.5 text-sm font-bold text-white">
                  {caseStudy.company}
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/70 p-4">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-cyan-400">
                  <UserCheck size={13} />
                  <span>Peran</span>
                </div>
                <div className="mt-1.5 text-sm font-bold text-white">
                  {caseStudy.role}
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/70 p-4">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-blue-400">
                  <Calendar size={13} />
                  <span>Periode</span>
                </div>
                <div className="mt-1.5 text-sm font-bold text-white">
                  {caseStudy.period}
                </div>
              </div>
            </div>

            {/* 1. Masalah & Tujuan */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                  <AlertCircle size={15} />
                  <span>Latar Belakang & Masalah</span>
                </div>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300">
                  {caseStudy.problem}
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400">
                  <Target size={15} />
                  <span>Tujuan Proyek</span>
                </div>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300">
                  {caseStudy.goal}
                </p>
              </div>
            </div>

            {/* 2. Kegiatan yang Dikerjakan Selama Magang */}
            <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
                <CheckCircle2 size={15} />
                <span>Kegiatan yang Dikerjakan</span>
              </div>
              <ul className="mt-3 space-y-2.5">
                {caseStudy.activities.map((activity, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-zinc-200"
                  >
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 font-mono text-[10px] font-bold text-cyan-300">
                      {idx + 1}
                    </span>
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Alur Kerja Sistem */}
            <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400">
                <Layers size={15} />
                <span>Alur Kerja Sistem</span>
              </div>
              <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                {caseStudy.workflowSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3.5"
                  >
                    <div className="font-mono text-[11px] font-bold text-sky-400">
                      TAHAP 0{idx + 1}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Tantangan Teknis & Solusi */}
            <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400">
                <Wrench size={15} />
                <span>Tantangan Teknis & Solusi</span>
              </div>
              <div className="mt-3.5 grid gap-3 md:grid-cols-3">
                {caseStudy.challenges.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-zinc-800 bg-zinc-950/75 p-4"
                  >
                    <h4 className="text-xs sm:text-sm font-bold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Hasil & Aksi Cepat */}
            <div className="rounded-2xl border border-sky-500/25 bg-sky-950/25 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
                <Sparkles size={15} />
                <span>Hasil Akhir & Teknologi</span>
              </div>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-200">
                {caseStudy.outcome}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-sky-500/30 bg-sky-950/60 px-3 py-1 text-xs font-medium text-sky-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 pt-4 border-t border-sky-900/40">
                <button
                  type="button"
                  onClick={() => onTabChange("preview")}
                  className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-500"
                >
                  <Eye size={14} />
                  <span>Coba Live Preview</span>
                </button>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-sky-500/50 hover:text-white"
                >
                  <span>Kunjungi Website</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* Iframe View */
          <div className="relative flex-1 bg-black">
            <iframe
              src={project.liveUrl}
              title={project.title}
              className="h-full w-full border-0"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
