"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Menu, X } from "lucide-react";
import { KishoreMonogramIcon } from "@/components/icons/BrandIcons";

const NAV_ITEMS = [
  { id: "hero", labelKey: "home" },
  { id: "projects", labelKey: "projects" },
  { id: "about", labelKey: "about" },
  { id: "skills", labelKey: "skills" },
  { id: "achievements", labelKey: "achievements" },
  { id: "learning", labelKey: "learning" },
  { id: "contact", labelKey: "contact" },
] as const;

export function Navbar({ activeSection = "hero" }: { activeSection?: string }) {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#648BFF] focus:text-[#080D18] focus:font-semibold focus:rounded-md focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white font-mono text-xs"
      >
        {t.common.skipToContent}
      </a>

      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          isScrolled
            ? "bg-[#080D18]/95 backdrop-blur-md border-b border-[rgba(167,179,198,0.14)]"
            : "bg-[#080D18]/85 border-b border-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[72px]">
            {/* Brand */}
            <a
              href="#hero"
              className="flex items-center gap-3 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#648BFF]"
              aria-label="Kishore Portfolio Home"
            >
              <KishoreMonogramIcon className="w-8 h-8" />
              <div className="flex flex-col">
                <span className="font-display font-bold text-sm sm:text-base tracking-tight text-[#F5F7FC] group-hover:text-[#42D9C8] transition-colors">
                  Kishore
                </span>
                <span className="font-mono text-[10px] text-[#A7B3C6] tracking-widest uppercase">
                  B.Tech IT
                </span>
              </div>
            </a>

            {/* Desktop Navigation with Active Section State */}
            <nav
              className="hidden md:flex items-center gap-1 lg:gap-1.5"
              aria-label="Primary Navigation"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative px-3 py-1.5 rounded-md font-sans text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#648BFF] ${
                      isActive
                        ? "text-[#F5F7FC] bg-[#111B2D]"
                        : "text-[#A7B3C6] hover:text-[#F5F7FC] hover:bg-[#111B2D]/60"
                    }`}
                  >
                    <span>{t.nav[item.labelKey]}</span>
                    {isActive && (
                      <span
                        className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-[#42D9C8]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Mobile Hamburger */}
            <div className="flex md:hidden items-center">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-[#A7B3C6] hover:text-[#F5F7FC] hover:bg-[#111B2D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#648BFF]"
                aria-label={mobileMenuOpen ? t.common.closeMenu : t.common.openMenu}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0C1322] border-b border-[rgba(167,179,198,0.14)] px-4 pt-2 pb-5 space-y-1">
            <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3 py-2.5 rounded-lg font-sans text-sm font-medium flex items-center justify-between ${
                      isActive
                        ? "text-[#42D9C8] bg-[#111B2D]"
                        : "text-[#A7B3C6] hover:text-[#F5F7FC] hover:bg-[#111B2D]"
                    }`}
                  >
                    <span>{t.nav[item.labelKey]}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#42D9C8]" />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
