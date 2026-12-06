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
        className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#26536b] bg-[#0e3449] text-[#edf5f9]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="border-b border-[#26536b] bg-[#081e2d] px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h3
                id="project-modal-title"
                className="truncate text-sm font-bold text-[#edf5f9] sm:text-base"
              >
                {project.title}
              </h3>
              <p className="hidden truncate font-mono text-xs text-[#b8d2e0] sm:block">
                {project.liveUrl}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#145374] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#1c668c]"
              >
                <span className="hidden sm:inline">Buka Tab Baru</span>
                <span className="sm:hidden">Buka</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#5a92ae] bg-[#133d54] text-[#edf5f9] transition-colors hover:bg-[#1b4e69]"
                aria-label="Tutup modal proyek"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "case-study"}
              onClick={() => onTabChange("case-study")}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-4 text-xs font-semibold transition-colors ${
                activeTab === "case-study"
                  ? "bg-[#8ed5ea] text-[#081e2d]"
                  : "border border-[#5a92ae] bg-[#133d54] text-[#edf5f9] hover:bg-[#1b4e69]"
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
                  ? "bg-[#8ed5ea] text-[#081e2d]"
                  : "border border-[#5a92ae] bg-[#133d54] text-[#edf5f9] hover:bg-[#1b4e69]"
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
            <dl className="grid gap-3 border-b border-[#26536b] pb-5 sm:grid-cols-3">
              <div className="rounded-lg border border-[#26536b] bg-[#133d54] p-4">
                <dt className="font-mono text-xs text-[#8ed5ea]">Perusahaan</dt>
                <dd className="mt-1 text-sm font-bold text-[#edf5f9]">
                  {caseStudy.company}
                </dd>
              </div>

              <div className="rounded-lg border border-[#26536b] bg-[#133d54] p-4">
                <dt className="font-mono text-xs text-[#8ed5ea]">Peran</dt>
                <dd className="mt-1 text-sm font-bold text-[#edf5f9]">
                  {caseStudy.role}
                </dd>
              </div>

              <div className="rounded-lg border border-[#26536b] bg-[#133d54] p-4">
                <dt className="font-mono text-xs text-[#8ed5ea]">Periode</dt>
                <dd className="mt-1 text-sm font-bold text-[#edf5f9]">
                  {caseStudy.period}
                </dd>
              </div>
            </dl>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[#26536b] bg-[#133d54] p-5">
                <h4 className="text-sm font-bold text-[#edf5f9]">
                  Latar Belakang dan Masalah
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#b8d2e0]">
                  {caseStudy.problem}
                </p>
              </div>

              <div className="rounded-xl border border-[#26536b] bg-[#133d54] p-5">
                <h4 className="text-sm font-bold text-[#edf5f9]">
                  Tujuan Proyek
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#b8d2e0]">
                  {caseStudy.goal}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#26536b] bg-[#133d54] p-5">
              <h4 className="text-sm font-bold text-[#edf5f9]">
                Kegiatan yang Dikerjakan Selama Magang
              </h4>
              <ol className="mt-3.5 space-y-2.5">
                {caseStudy.activities.map((activity, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#edf5f9]"
                  >
                    <span className="mt-0.5 font-mono text-xs font-semibold text-[#8ed5ea] shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{activity}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-[#26536b] bg-[#133d54] p-5">
              <h4 className="text-sm font-bold text-[#edf5f9]">
                Alur Kerja Sistem
              </h4>
              <ol className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {caseStudy.workflowSteps.map((step, idx) => (
                  <li
                    key={idx}
                    className="rounded-lg border border-[#26536b] bg-[#081e2d] p-3.5"
                  >
                    <div className="font-mono text-xs font-semibold text-[#8ed5ea]">
                      Tahap 0{idx + 1}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#b8d2e0]">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-[#26536b] bg-[#133d54] p-5">
              <h4 className="text-sm font-bold text-[#edf5f9]">
                Tantangan Teknis dan Solusi
              </h4>
              <div className="mt-3.5 divide-y divide-[#26536b] border-t border-[#26536b]">
                {caseStudy.challenges.map((item, idx) => (
                  <div key={idx} className="py-3.5 first:pt-3.5 last:pb-0">
                    <h5 className="text-sm font-semibold text-[#edf5f9]">
                      {item.title}
                    </h5>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#b8d2e0]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#5a92ae] bg-[#133d54] p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#8ed5ea]">
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Hasil Akhir dan Teknologi</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#edf5f9]">
                {caseStudy.outcome}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#26536b] bg-[#081e2d] px-2.5 py-1 text-xs font-medium text-[#b8d2e0]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#26536b] pt-4">
                <button
                  type="button"
                  onClick={() => onTabChange("preview")}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#8ed5ea] px-4 py-2 text-xs font-semibold text-[#081e2d] transition-colors hover:bg-[#a6dff0]"
                >
                  <Eye size={14} aria-hidden="true" />
                  <span>Coba Live Preview</span>
                </button>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#5a92ae] bg-[#081e2d] px-4 py-2 text-xs font-semibold text-[#edf5f9] transition-colors hover:bg-[#133d54]"
                >
                  <span>Kunjungi Website</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative flex-1 bg-[#071925]">
            {!isIframeLoaded && (
              <div
                role="status"
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#081e2d] p-6 text-center"
              >
                <p className="text-sm font-semibold text-[#edf5f9]">
                  Memuat pratinjau langsung {project.title}...
                </p>
                <p className="text-xs text-[#b8d2e0]">
                  Jika pratinjau membutuhkan waktu lama, buka langsung di tab baru.
                </p>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#145374] px-4 text-xs font-semibold text-white hover:bg-[#1c668c]"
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
