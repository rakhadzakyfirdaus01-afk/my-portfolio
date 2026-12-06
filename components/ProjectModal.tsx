"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  X,
  ExternalLink,
  BookOpen,
  Eye,
  CheckCircle2,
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
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);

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
  const isIframeLoaded = loadedUrl === project.liveUrl;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-2.5 sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#294840] bg-[#112420] text-[#eff5f2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="border-b border-[#294840] bg-[#0d1c19] px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h3
                id="project-modal-title"
                className="truncate text-sm font-bold text-[#eff5f2] sm:text-base"
              >
                {project.title}
              </h3>
              <p className="hidden truncate font-mono text-xs text-[#b2c8bf] sm:block">
                {project.liveUrl}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#1f634e] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#1b5644]"
              >
                <span className="hidden sm:inline">Buka Tab Baru</span>
                <span className="sm:hidden">Buka</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#537b6e] bg-[#172e29] text-[#eff5f2] transition-colors hover:bg-[#224039]"
                aria-label="Tutup modal proyek"
              >
                <X size={18} aria-hidden="true" />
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
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-4 text-xs font-semibold transition-colors ${
                activeTab === "case-study"
                  ? "bg-[#7ed4b8] text-[#0d1c19]"
                  : "border border-[#537b6e] bg-[#172e29] text-[#eff5f2] hover:bg-[#224039]"
              }`}
            >
              <BookOpen size={14} aria-hidden="true" />
              <span>Studi Kasus</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "preview"}
              onClick={() => onTabChange("preview")}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-4 text-xs font-semibold transition-colors ${
                activeTab === "preview"
                  ? "bg-[#7ed4b8] text-[#0d1c19]"
                  : "border border-[#537b6e] bg-[#172e29] text-[#eff5f2] hover:bg-[#224039]"
              }`}
            >
              <Eye size={14} aria-hidden="true" />
              <span>Live Preview</span>
            </button>
          </div>
        </div>

        {/* Isi Modal */}
        {activeTab === "case-study" ? (
          <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-7 sm:py-6 space-y-6">
            {/* Ringkasan Meta Magang */}
            <dl className="grid gap-3 border-b border-[#294840] pb-5 sm:grid-cols-3">
              <div className="rounded-lg border border-[#294840] bg-[#172e29] p-4">
                <dt className="font-mono text-xs text-[#7ed4b8]">Perusahaan</dt>
                <dd className="mt-1 text-sm font-bold text-[#eff5f2]">
                  {caseStudy.company}
                </dd>
              </div>

              <div className="rounded-lg border border-[#294840] bg-[#172e29] p-4">
                <dt className="font-mono text-xs text-[#7ed4b8]">Peran</dt>
                <dd className="mt-1 text-sm font-bold text-[#eff5f2]">
                  {caseStudy.role}
                </dd>
              </div>

              <div className="rounded-lg border border-[#294840] bg-[#172e29] p-4">
                <dt className="font-mono text-xs text-[#7ed4b8]">Periode</dt>
                <dd className="mt-1 text-sm font-bold text-[#eff5f2]">
                  {caseStudy.period}
                </dd>
              </div>
            </dl>

            {/* 1. Latar Belakang & Tujuan */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[#294840] bg-[#172e29] p-5">
                <h4 className="text-sm font-bold text-[#eff5f2]">
                  Latar Belakang dan Masalah
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#b2c8bf]">
                  {caseStudy.problem}
                </p>
              </div>

              <div className="rounded-xl border border-[#294840] bg-[#172e29] p-5">
                <h4 className="text-sm font-bold text-[#eff5f2]">
                  Tujuan Proyek
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#b2c8bf]">
                  {caseStudy.goal}
                </p>
              </div>
            </div>

            {/* 2. Kegiatan yang Dikerjakan */}
            <div className="rounded-xl border border-[#294840] bg-[#172e29] p-5">
              <h4 className="text-sm font-bold text-[#eff5f2]">
                Kegiatan yang Dikerjakan Selama Magang
              </h4>
              <ol className="mt-3.5 space-y-2.5">
                {caseStudy.activities.map((activity, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#eff5f2]"
                  >
                    <span className="mt-0.5 font-mono text-xs font-semibold text-[#7ed4b8] shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{activity}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* 3. Alur Kerja Sistem */}
            <div className="rounded-xl border border-[#294840] bg-[#172e29] p-5">
              <h4 className="text-sm font-bold text-[#eff5f2]">
                Alur Kerja Sistem
              </h4>
              <ol className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {caseStudy.workflowSteps.map((step, idx) => (
                  <li
                    key={idx}
                    className="rounded-lg border border-[#294840] bg-[#0d1c19] p-3.5"
                  >
                    <div className="font-mono text-xs font-semibold text-[#7ed4b8]">
                      Tahap 0{idx + 1}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#b2c8bf]">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* 4. Tantangan Teknis & Solusi */}
            <div className="rounded-xl border border-[#294840] bg-[#172e29] p-5">
              <h4 className="text-sm font-bold text-[#eff5f2]">
                Tantangan Teknis dan Solusi
              </h4>
              <div className="mt-3.5 divide-y divide-[#294840] border-t border-[#294840]">
                {caseStudy.challenges.map((item, idx) => (
                  <div key={idx} className="py-3.5 first:pt-3.5 last:pb-0">
                    <h5 className="text-sm font-semibold text-[#eff5f2]">
                      {item.title}
                    </h5>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#b2c8bf]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Hasil Akhir */}
            <div className="rounded-xl border border-[#537b6e] bg-[#172e29] p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#7ed4b8]">
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Hasil Akhir dan Teknologi</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#eff5f2]">
                {caseStudy.outcome}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#294840] bg-[#0d1c19] px-2.5 py-1 text-xs font-medium text-[#b2c8bf]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#294840] pt-4">
                <button
                  type="button"
                  onClick={() => onTabChange("preview")}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7ed4b8] px-4 py-2 text-xs font-semibold text-[#0d1c19] transition-colors hover:bg-[#95dec6]"
                >
                  <Eye size={14} aria-hidden="true" />
                  <span>Coba Live Preview</span>
                </button>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#537b6e] bg-[#0d1c19] px-4 py-2 text-xs font-semibold text-[#eff5f2] transition-colors hover:bg-[#1e3a33]"
                >
                  <span>Kunjungi Website</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* Iframe Live Preview dengan Loading State Jelas (R-27) */
          <div className="relative flex-1 bg-[#0b1714]">
            {!isIframeLoaded && (
              <div
                role="status"
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0d1c19] p-6 text-center"
              >
                <p className="text-sm font-semibold text-[#eff5f2]">
                  Memuat pratinjau langsung {project.title}...
                </p>
                <p className="text-xs text-[#b2c8bf]">
                  Jika pratinjau membutuhkan waktu lama, buka langsung di tab baru.
                </p>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1f634e] px-4 text-xs font-semibold text-white hover:bg-[#1b5644]"
                >
                  <span>Buka Tab Baru</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            )}
            <iframe
              src={project.liveUrl}
              title={project.title}
              width={1280}
              height={800}
              onLoad={() => setLoadedUrl(project.liveUrl)}
              className="h-full w-full border-0 bg-white"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
