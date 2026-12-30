"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function CurrentlyExploring() {
  const { t } = useLanguage();

  return (
    <section
      id="learning"
      aria-labelledby="learning-heading"
      className="py-20 sm:py-28 border-b border-[rgba(167,179,198,0.12)] bg-[#080D18]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-2.5 mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#42D9C8]">
            {t.learning.sectionLabel}
          </span>
          <div className="overflow-hidden">
            <h2
              id="learning-heading"
              className="motion-heading-mask font-display font-bold tracking-[-0.025em] text-[#F5F7FC]"
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 3rem)" }}
            >
              {t.learning.sectionTitle}
            </h2>
          </div>
          <p className="font-sans text-[#A7B3C6] text-sm sm:text-base">
            {t.learning.sectionSubtitle}
          </p>
        </div>

        <div id="learning-timeline" className="relative">
          {/* Static background rail */}
          <div
            className="hidden md:block absolute left-6 top-6 bottom-6 w-[1px] bg-[rgba(167,179,198,0.16)] pointer-events-none"
            aria-hidden="true"
          />

          {/* Scroll-linked animated rail */}
          <div
            id="learning-rail"
            className="hidden md:block absolute left-6 top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#648BFF] via-[#42D9C8] to-[#42D9C8] origin-top pointer-events-none"
            aria-hidden="true"
          />

          <div className="motion-stagger-group space-y-6 md:pl-16">
            {t.learning.items.map((item) => (
              <div
                key={item.step}
                className="timeline-step-card motion-stagger-item relative flex flex-col md:flex-row items-start gap-5 p-6 rounded-xl bg-[#111B2D]/60 border border-[rgba(167,179,198,0.14)] hover:border-[#648BFF]/40 transition-colors"
              >
                <div className="flex items-center gap-3 md:flex-col md:items-center shrink-0">
                  <div className="timeline-step-badge w-11 h-11 rounded-lg bg-[#080D18] border border-[rgba(100,139,255,0.35)] flex items-center justify-center font-mono font-semibold text-sm text-[#648BFF] transition-colors duration-300">
                    {String(item.step).padStart(2, "0")}
                  </div>
                  <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-[#080D18] text-[#42D9C8] border border-[rgba(167,179,198,0.14)]">
                    {item.focusLabel}
                  </span>
                </div>

                <div className="space-y-2.5 flex-1">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5F7FC]">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#A7B3C6] leading-relaxed max-w-3xl">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.topics.map((topic, tIdx) => (
                      <span
                        key={tIdx}
                        className="font-mono px-2.5 py-1 rounded-md bg-[#080D18] border border-[rgba(167,179,198,0.14)] text-[11px] text-[#A7B3C6]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
