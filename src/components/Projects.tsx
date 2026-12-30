"use client";

import React, { useState, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Project, ProjectStatus } from "@/types/site";
import { ProjectModal } from "@/components/ProjectModal";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function getStatusStyle(status: ProjectStatus) {
  switch (status) {
    case "Public Source":
      return "border-[#648BFF]/40 bg-[#648BFF]/12 text-[#648BFF]";
    case "Live & Docs":
      return "border-[#42D9C8]/40 bg-[#42D9C8]/12 text-[#42D9C8]";
    case "Concept & Docs":
    default:
      return "border-[#FFB86B]/40 bg-[#FFB86B]/12 text-[#FFB86B]";
  }
}

function ProjectCard({
  project,
  layout,
  onOpenDetails,
}: {
  project: Project;
  layout: "split-left" | "split-right" | "wide-top";
  onOpenDetails: (p: Project) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [hovered, setHovered] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -y * 3.5,
      ry: x * 3.5,
    });
  };

  const resetTilt = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  const bannerBlock = (
    <div className="relative overflow-hidden rounded-xl bg-[#080D18] border border-[rgba(167,179,198,0.16)] group-hover/card:border-[#42D9C8]/40 transition-colors">
      <div
        className={`relative w-full ${
          layout === "wide-top"
            ? "aspect-[3/1] min-h-[160px]"
            : "aspect-[16/9] lg:h-full lg:min-h-[280px]"
        } overflow-hidden`}
      >
        <Image
          src={project.bannerSrc}
          alt={project.bannerAlt}
          fill
          sizes={
            layout === "wide-top"
              ? "(max-width: 1024px) 100vw, 1100px"
              : "(max-width: 1024px) 100vw, 620px"
          }
          className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.03]"
        />
      </div>
    </div>
  );

  const detailsBlock = (
    <div className="flex flex-col justify-between space-y-6">
      <div className="space-y-4">
        <div className="flex items-center flex-wrap gap-3">
          <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#42D9C8]">
            {project.number}
          </span>
          <span
            className={`font-mono text-[10px] uppercase font-semibold px-2.5 py-1 rounded-full border ${getStatusStyle(
              project.status
            )}`}
          >
            {project.status}
          </span>
          <span className="font-mono text-xs text-[#A7B3C6]">
            {project.category}
          </span>
        </div>

        <h3
          className="font-display font-bold tracking-[-0.025em] leading-[1.08] text-[#F5F7FC] transition-transform duration-300 ease-out group-hover/card:translate-x-1"
          style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
        >
          {project.title}
        </h3>

        <p className="font-sans text-sm sm:text-base text-[#A7B3C6] leading-[1.7]">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-md bg-[#080D18] border border-[rgba(167,179,198,0.14)] font-mono text-xs text-[#A7B3C6]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Working Links & Case Study Action */}
      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[rgba(167,179,198,0.12)]">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#42D9C8] hover:bg-[#35c4b4] text-[#080D18] font-display font-bold text-xs sm:text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>{project.liveButtonLabel}</span>
            <ExternalLink className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="group/btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#648BFF] hover:bg-[#5279f2] text-[#080D18] font-display font-bold text-xs sm:text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D9C8]"
          >
            <span>{project.primaryActionLabel}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>
        )}

        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/repo inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#080D18] hover:bg-[#0C1322] text-[#F5F7FC] border border-[rgba(167,179,198,0.2)] hover:border-[#648BFF] font-sans font-medium text-xs sm:text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#648BFF]"
        >
          <GithubIcon className="w-4 h-4 text-[#A7B3C6] group-hover/repo:text-[#F5F7FC] transition-colors" />
          <span>{project.repoButtonLabel}</span>
        </a>

        {project.liveUrl && (
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-lg bg-transparent hover:bg-[#080D18] text-[#A7B3C6] hover:text-[#F5F7FC] border border-[rgba(167,179,198,0.14)] font-mono text-xs transition-colors"
          >
            <span>{project.primaryActionLabel}</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <article
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform:
          hovered && !reducedMotion
            ? `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            : "perspective(1200px) rotateX(0deg) rotateY(0deg)",
        transition: hovered ? "transform 0.12s ease-out" : "transform 0.35s ease-out",
      }}
      className="motion-project-card group/card rounded-2xl bg-[#111B2D]/80 border border-[rgba(167,179,198,0.16)] hover:border-[rgba(100,139,255,0.45)] p-6 sm:p-8 lg:p-10 shadow-xl shadow-black/25 transition-colors will-change-transform"
    >
      {layout === "wide-top" ? (
        <div className="space-y-8">
          {bannerBlock}
          {detailsBlock}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div
            className={`lg:col-span-7 ${
              layout === "split-right" ? "lg:order-2" : "lg:order-1"
            }`}
          >
            {bannerBlock}
          </div>
          <div
            className={`lg:col-span-5 flex flex-col justify-center ${
              layout === "split-right" ? "lg:order-1" : "lg:order-2"
            }`}
          >
            {detailsBlock}
          </div>
        </div>
      )}
    </article>
  );
}

export function Projects() {
  const { t } = useLanguage();
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const getLayout = (index: number): "split-left" | "split-right" | "wide-top" => {
    if (index === 0) return "split-left";
    if (index === 1) return "split-right";
    return "wide-top";
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 sm:py-28 border-b border-[rgba(167,179,198,0.12)] bg-[#080D18]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-2.5 mb-12 sm:mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#42D9C8]">
            {t.projects.sectionLabel}
          </span>
          <div className="overflow-hidden">
            <h2
              id="projects-heading"
              className="motion-heading-mask font-display font-bold tracking-[-0.025em] text-[#F5F7FC]"
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 3rem)" }}
            >
              {t.projects.sectionTitle}
            </h2>
          </div>
          <p className="font-sans text-[#A7B3C6] text-sm sm:text-base">
            {t.projects.sectionSubtitle}
          </p>
        </div>

        <div className="space-y-10 sm:space-y-12">
          {t.projects.items.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              layout={getLayout(idx)}
              onOpenDetails={setActiveModalProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
