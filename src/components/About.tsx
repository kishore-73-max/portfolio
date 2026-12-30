"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-28 border-b border-[rgba(167,179,198,0.12)] bg-[#080D18]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-2.5 mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#42D9C8]">
            {t.about.sectionLabel}
          </span>
          <div className="overflow-hidden">
            <h2
              id="about-heading"
              className="motion-heading-mask font-display font-bold tracking-[-0.025em] text-[#F5F7FC]"
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 3rem)" }}
            >
              {t.about.sectionTitle}
            </h2>
          </div>
          <p className="font-sans text-[#A7B3C6] text-sm sm:text-base">
            {t.about.sectionSubtitle}
          </p>
        </div>

        <div className="motion-stagger-group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: First-person Editorial Narrative + Hairline Interest Index */}
          <div className="lg:col-span-7 space-y-10">
            <div className="motion-stagger-item space-y-5 font-sans text-[#F5F7FC]/90 text-base sm:text-[17px] leading-[1.75]">
              {t.about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? "text-[#F5F7FC]" : "text-[#A7B3C6]"}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="motion-stagger-item space-y-4 pt-4 border-t border-[rgba(167,179,198,0.14)]">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#648BFF]">
                {t.about.interestsTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-x-8 sm:gap-y-6">
                {t.about.interests.map((interest, idx) => (
                  <div
                    key={idx}
                    className="py-3 sm:py-0 space-y-1.5 border-l-2 border-[rgba(100,139,255,0.35)] pl-4"
                  >
                    <h4 className="font-display font-semibold text-base text-[#F5F7FC]">
                      {interest.title}
                    </h4>
                    <p className="font-sans text-xs sm:text-[13px] text-[#A7B3C6] leading-relaxed">
                      {interest.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Portrait Frame */}
          <div className="motion-stagger-item lg:col-span-5">
            <div className="rounded-2xl overflow-hidden bg-[#111B2D] border border-[rgba(167,179,198,0.18)]">
              <div className="relative w-full aspect-[4/5]">
                <Image
                  src="/images/kishore.jpg"
                  alt="Satya Kishore Gollapalli"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  style={{ objectPosition: "center 15%" }}
                />
              </div>
              <div className="p-4 border-t border-[rgba(167,179,198,0.14)] flex items-center justify-between gap-2 bg-[#0C1322]">
                <div>
                  <p className="font-display font-semibold text-sm text-[#F5F7FC]">
                    {t.about.cardCaption.name}
                  </p>
                  <p className="font-mono text-[11px] text-[#A7B3C6]">
                    {t.about.cardCaption.subtitle}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#42D9C8]">
                  {t.about.cardCaption.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
