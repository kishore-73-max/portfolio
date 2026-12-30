"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function Achievements() {
  const { t } = useLanguage();

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="py-20 sm:py-28 border-b border-[rgba(167,179,198,0.12)] bg-[#0C1322]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-2.5 mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFB86B]">
            {t.achievements.sectionLabel}
          </span>
          <div className="overflow-hidden">
            <h2
              id="achievements-heading"
              className="motion-heading-mask font-display font-bold tracking-[-0.025em] text-[#F5F7FC]"
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 3rem)" }}
            >
              {t.achievements.sectionTitle}
            </h2>
          </div>
          <p className="font-sans text-[#A7B3C6] text-sm sm:text-base">
            {t.achievements.sectionSubtitle}
          </p>
        </div>

        {/* Horizontal Editorial List Rows */}
        <div className="motion-stagger-group divide-y divide-[rgba(167,179,198,0.14)] border-y border-[rgba(167,179,198,0.14)]">
          {t.achievements.items.map((item, idx) => (
            <div
              key={item.id}
              className="motion-stagger-item py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-4 flex items-start gap-4">
                <span className="font-mono text-sm font-semibold text-[#648BFF] pt-0.5">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#A7B3C6]">
                    {item.organization}
                  </p>
                  <p className="font-mono text-[11px] text-[#42D9C8]">
                    {item.type}
                  </p>
                </div>
              </div>

              <div className="md:col-span-6 space-y-1.5">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5F7FC]">
                  {item.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#A7B3C6] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="md:col-span-2 flex md:justify-end">
                <span className="font-mono text-[10px] uppercase font-semibold px-2.5 py-1 rounded-full bg-[#111B2D] border border-[rgba(167,179,198,0.2)] text-[#FFB86B]">
                  {item.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
