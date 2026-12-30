"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowUp } from "lucide-react";
import { KishoreMonogramIcon } from "@/components/icons/BrandIcons";

export function Footer() {
  const { t, data } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[rgba(167,179,198,0.14)] bg-[#080D18] text-[#A7B3C6] text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <KishoreMonogramIcon className="w-6 h-6" />
              <span className="font-display font-bold text-sm text-[#F5F7FC]">
                {data.identity.fullName}
              </span>
            </div>
            <p className="font-sans text-[#F5F7FC]/85 text-xs sm:text-sm">
              {t.footer.designedBy}
            </p>
            <p className="text-[#A7B3C6] text-[11px] font-mono">
              {data.identity.college} · Class of {data.identity.gradYear}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            <nav className="flex flex-wrap items-center gap-4 text-xs font-sans" aria-label="Footer Navigation">
              <a href="#about" className="hover:text-[#F5F7FC] transition-colors">
                {t.nav.about}
              </a>
              <a href="#skills" className="hover:text-[#F5F7FC] transition-colors">
                {t.nav.skills}
              </a>
              <a href="#projects" className="hover:text-[#F5F7FC] transition-colors">
                {t.nav.projects}
              </a>
              <a href="#learning" className="hover:text-[#F5F7FC] transition-colors">
                {t.nav.learning}
              </a>
              <a href="#contact" className="hover:text-[#F5F7FC] transition-colors">
                {t.nav.contact}
              </a>
            </nav>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label={t.footer.backToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111B2D] hover:bg-[#162238] text-[#F5F7FC] border border-[rgba(167,179,198,0.18)] font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#648BFF]"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-5 border-t border-[rgba(167,179,198,0.12)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] font-mono text-[#A7B3C6]">
          <span>{t.footer.integrityNote}</span>
          <span>
            © {new Date().getFullYear()} {data.identity.fullName}. {t.footer.rights}
          </span>
        </div>
      </div>
    </footer>
  );
}
