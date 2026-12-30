"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function Skills() {
  const { t } = useLanguage();

  const getLevelBadgeStyle = (level: "Learning" | "Practicing" | "Hands-on Experience") => {
    switch (level) {
      case "Hands-on Experience":
        return "border-[#42D9C8]/40 bg-[#42D9C8]/10 text-[#42D9C8]";
      case "Practicing":
        return "border-[#648BFF]/40 bg-[#648BFF]/10 text-[#648BFF]";
      case "Learning":
      default:
        return "border-[rgba(167,179,198,0.22)] bg-[#080D18] text-[#A7B3C6]";
    }
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-28 border-b border-[rgba(167,179,198,0.12)] bg-[#0C1322]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-2.5 mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#42D9C8]">
            {t.skills.sectionLabel}
          </span>
          <div className="overflow-hidden">
            <h2
              id="skills-heading"
              className="motion-heading-mask font-display font-bold tracking-[-0.025em] text-[#F5F7FC]"
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 3rem)" }}
            >
              {t.skills.sectionTitle}
            </h2>
          </div>
          <p className="font-sans text-[#A7B3C6] text-sm sm:text-base">
            {t.skills.sectionSubtitle}
          </p>
        </div>

        {/* 5 Professional Skill Groups */}
        <div className="motion-stagger-group grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.skills.groups.map((group, idx) => (
            <div
              key={group.title}
              className={`motion-stagger-item rounded-xl bg-[#111B2D]/70 border border-[rgba(167,179,198,0.16)] p-6 space-y-5 ${
                idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="flex items-center justify-between pb-3 border-b border-[rgba(167,179,198,0.14)]">
                <h3 className="font-display text-lg font-bold text-[#F5F7FC]">
                  {group.title}
                </h3>
                <span className="font-mono text-[11px] text-[#648BFF]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                  >
                    <span className="font-sans font-medium text-[#F5F7FC]">
                      {item.name}
                    </span>
                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 rounded-full border shrink-0 ${getLevelBadgeStyle(
                        item.level
                      )}`}
                    >
                      {item.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 pt-6 border-t border-[rgba(167,179,198,0.12)] font-mono text-xs text-[#A7B3C6]">
          {t.skills.note}
        </p>
      </div>
    </section>
  );
}
