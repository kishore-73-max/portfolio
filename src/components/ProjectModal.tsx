"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { Project } from "@/types/site";
import { useLanguage } from "@/context/LanguageContext";
import { X, AlertCircle, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (project) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  const { modalSections } = t.projects;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#111B2D] border border-[rgba(167,179,198,0.22)] shadow-2xl p-6 sm:p-8 space-y-6 z-10">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(167,179,198,0.14)] pb-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-mono text-xs text-[#42D9C8]">
                {project.number} · {project.category}
              </span>
              <span className="font-mono text-[10px] uppercase font-semibold px-2.5 py-0.5 rounded-full border border-[rgba(100,139,255,0.4)] bg-[#080D18] text-[#F5F7FC]">
                {project.status}
              </span>
            </div>
            <h3
              id="modal-project-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F7FC]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.projects.closeDetails}
            className="p-2 rounded-lg text-[#A7B3C6] hover:text-[#F5F7FC] bg-[#080D18] hover:bg-[#0C1322] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#648BFF]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Verified Project Banner */}
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#080D18] border border-[rgba(167,179,198,0.16)]">
          <Image
            src={project.bannerSrc}
            alt={project.bannerAlt}
            fill
            sizes="(max-width: 768px) 100vw, 640px"
            className="object-cover"
          />
        </div>

        {/* Case Study Sections */}
        <div className="space-y-5 font-sans text-sm leading-[1.7]">
          <section className="space-y-1.5">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#42D9C8]">
              {modalSections.overview}
            </h4>
            <p className="text-[#F5F7FC]">{project.caseStudy.overview}</p>
          </section>

          <section className="space-y-1.5">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#42D9C8]">
              {modalSections.problem}
            </h4>
            <p className="text-[#A7B3C6]">{project.caseStudy.problem}</p>
          </section>

          <section className="space-y-1.5">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#42D9C8]">
              {modalSections.approach}
            </h4>
            <p className="text-[#A7B3C6]">{project.caseStudy.approach}</p>
          </section>

          <section className="space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#42D9C8]">
              {modalSections.verifiedCapabilities}
            </h4>
            <ul className="space-y-1.5 list-disc list-inside text-[#A7B3C6]">
              {project.caseStudy.verifiedCapabilities.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="space-y-1.5">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#42D9C8]">
              {modalSections.currentStatus}
            </h4>
            <p className="text-[#F5F7FC]">{project.caseStudy.currentStatus}</p>
          </section>

          <section className="space-y-2 pt-1">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#A7B3C6]">
              {modalSections.technologies}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="font-mono px-2.5 py-1 rounded-md bg-[#080D18] border border-[rgba(167,179,198,0.16)] text-xs text-[#F5F7FC]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Scope Disclaimer */}
        {project.caseStudy.scopeNote && (
          <div className="p-3.5 rounded-xl bg-[#080D18] border border-[#FFB86B]/30 text-xs text-[#FFB86B] flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{project.caseStudy.scopeNote}</span>
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-4 border-t border-[rgba(167,179,198,0.14)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#42D9C8] hover:bg-[#35c4b4] text-[#080D18] font-display text-xs font-bold transition-colors"
              >
                <span>{project.liveButtonLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#080D18] hover:bg-[#0C1322] text-[#F5F7FC] border border-[rgba(167,179,198,0.2)] text-xs font-mono transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>{project.repoButtonLabel}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#080D18] hover:bg-[#0C1322] text-[#F5F7FC] text-xs font-mono transition-colors border border-[rgba(167,179,198,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#648BFF]"
          >
            {t.projects.closeDetails}
          </button>
        </div>
      </div>
    </div>
  );
}
