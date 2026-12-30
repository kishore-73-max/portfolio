"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";

export function Hero() {
  const { t, data } = useLanguage();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative py-16 sm:py-24 lg:py-32 bg-[#080D18] editorial-grid border-b border-[rgba(167,179,198,0.12)] overflow-hidden"
    >
      {/* Abstract Network-Inspired SVG Backdrop (subtle, static, non-distracting) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.18]"
        viewBox="0 0 1200 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g stroke="#648BFF" strokeOpacity="0.22" strokeWidth="1">
          <line x1="780" y1="80" x2="960" y2="160" />
          <line x1="960" y1="160" x2="1120" y2="110" />
          <line x1="960" y1="160" x2="880" y2="310" />
          <line x1="880" y1="310" x2="1080" y2="380" />
          <line x1="1080" y1="380" x2="1160" y2="240" />
          <line x1="780" y1="80" x2="660" y2="220" />
          <line x1="660" y1="220" x2="880" y2="310" />
        </g>
        <g fill="#42D9C8" fillOpacity="0.45">
          <circle cx="780" cy="80" r="3" />
          <circle cx="960" cy="160" r="3.5" />
          <circle cx="1120" cy="110" r="2.5" />
          <circle cx="880" cy="310" r="3" />
          <circle cx="1080" cy="380" r="3" />
          <circle cx="1160" cy="240" r="2.5" />
          <circle cx="660" cy="220" r="2.5" />
        </g>
      </svg>

      {/* Subtle architectural depth */}
      <div
        className="absolute -top-28 right-0 w-[480px] h-[360px] bg-[#648BFF]/[0.07] blur-[130px] pointer-events-none rounded-full"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Main Identity & Positioning */}
          <div className="lg:col-span-7 space-y-6">
            <div className="hero-animate flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A7B3C6]">
              <span className="text-[#42D9C8]">{t.hero.eyebrow}</span>
              <span aria-hidden="true">/</span>
              {t.hero.metadata.map((item, idx) => (
                <React.Fragment key={item}>
                  <span className={idx === 2 ? "text-[#F5F7FC]" : ""}>{item}</span>
                  {idx < t.hero.metadata.length - 1 && <span aria-hidden="true">·</span>}
                </React.Fragment>
              ))}
            </div>

            <div className="space-y-3">
              <h1
                id="hero-heading"
                className="hero-animate font-display font-bold tracking-[-0.035em] leading-[1.02] text-[#F5F7FC]"
                style={{ fontSize: "clamp(2.3rem, 4.6vw, 3.9rem)" }}
              >
                {t.hero.name}
              </h1>

              <p
                className="hero-animate font-display font-semibold tracking-tight text-[#42D9C8]"
                style={{ fontSize: "clamp(1.15rem, 2vw, 1.5rem)" }}
              >
                {t.hero.supportingLine}
              </p>
            </div>

            <p className="hero-animate font-sans text-[#A7B3C6] text-base sm:text-[17px] leading-[1.7] max-w-2xl">
              {t.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-animate flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#648BFF] hover:bg-[#5279f2] text-[#080D18] font-display font-bold text-sm tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D9C8]"
              >
                <span>{t.hero.buttons.exploreProjects}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={data.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#111B2D] hover:bg-[#162238] text-[#F5F7FC] border border-[rgba(167,179,198,0.2)] hover:border-[#42D9C8] font-sans font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#648BFF]"
              >
                <GithubIcon className="w-4 h-4 text-[#42D9C8]" />
                <span>{t.hero.buttons.githubProfile}</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-transparent hover:bg-[#111B2D] text-[#A7B3C6] hover:text-[#F5F7FC] border border-[rgba(167,179,198,0.16)] font-sans font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#648BFF]"
              >
                <Mail className="w-4 h-4" />
                <span>{t.hero.buttons.contactMe}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Focus Matrix */}
          <div className="lg:col-span-5 hero-animate">
            <aside
              className="rounded-2xl bg-[#111B2D] border border-[rgba(167,179,198,0.18)] overflow-hidden shadow-2xl shadow-black/40"
              aria-label="Engineering and security focus areas"
            >
              <div className="h-[2px] w-full bg-gradient-to-r from-[#648BFF] to-[#42D9C8]" />
              <div className="flex items-center justify-between px-5 py-3 bg-[#0C1322] border-b border-[rgba(167,179,198,0.12)] font-mono">
                <span className="text-[11px] text-[#42D9C8]">kishore-73-max</span>
                <span className="text-[10px] uppercase tracking-widest text-[#A7B3C6]">
                  FOCUS // 2026
                </span>
              </div>
              <div className="divide-y divide-[rgba(167,179,198,0.1)] font-mono">
                {t.hero.focusAreas.map((area) => (
                  <div key={area.label} className="px-5 py-4 space-y-1">
                    <span className="block text-[10px] uppercase tracking-widest text-[#648BFF]">
                      {area.label}
                    </span>
                    <p className="text-xs sm:text-[13px] text-[#F5F7FC] font-medium leading-relaxed">
                      {area.value}
                    </p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
