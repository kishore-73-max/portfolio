"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Mail, Copy, Check, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";

export function Contact() {
  const { t, data } = useLanguage();
  const [copied, setCopied] = useState(false);

  const email = data.links.email.trim();
  const github = data.links.github.trim();
  const linkedin = data.links.linkedin.trim();

  const handleCopyEmail = () => {
    if (!email) return;
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const getChannelMeta = (type: "email" | "github" | "linkedin") => {
    switch (type) {
      case "email":
        return {
          icon: <Mail className="w-4 h-4 text-[#FFB86B]" />,
          href: `mailto:${email}`,
          external: false,
        };
      case "github":
        return {
          icon: <GithubIcon className="w-4 h-4 text-[#F5F7FC]" />,
          href: github,
          external: true,
        };
      case "linkedin":
      default:
        return {
          icon: <LinkedinIcon className="w-4 h-4 text-[#648BFF]" />,
          href: linkedin,
          external: true,
        };
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-28 bg-[#0C1322]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-2.5 mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#42D9C8]">
            {t.contact.sectionLabel}
          </span>
          <div className="overflow-hidden">
            <h2
              id="contact-heading"
              className="motion-heading-mask font-display font-bold tracking-[-0.025em] text-[#F5F7FC]"
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 3rem)" }}
            >
              {t.contact.headline}
            </h2>
          </div>
          <p className="font-sans text-[#A7B3C6] text-sm sm:text-base leading-relaxed">
            {t.contact.subtext}
          </p>
        </div>

        <div className="motion-stagger-group grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Primary Email Panel */}
          <div className="motion-stagger-item lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#111B2D] border border-[rgba(167,179,198,0.18)] space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-wider text-[#42D9C8]">
                  {t.contact.sectionTitle}
                </p>
                <p className="font-mono text-sm sm:text-base text-[#F5F7FC] break-all">
                  {email}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href={`mailto:${email}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#648BFF] hover:bg-[#5279f2] text-[#080D18] font-display font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D9C8]"
                >
                  <Mail className="w-4 h-4" />
                  <span>{t.contact.emailButton}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#080D18] hover:bg-[#0C1322] text-[#F5F7FC] border border-[rgba(167,179,198,0.18)] hover:border-[#648BFF] font-mono text-xs transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#42D9C8]" />
                      <span className="text-[#42D9C8]">{t.contact.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#A7B3C6]" />
                      <span>{t.contact.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Verified Channels */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.contact.channels.map((channel) => {
              const meta = getChannelMeta(channel.type);

              return (
                <a
                  key={channel.type}
                  href={meta.href}
                  target={meta.external ? "_blank" : undefined}
                  rel={meta.external ? "noopener noreferrer" : undefined}
                  className="motion-stagger-item block p-5 rounded-xl bg-[#111B2D]/70 border border-[rgba(167,179,198,0.16)] hover:border-[#648BFF]/60 transition-colors space-y-4 h-full group"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-lg bg-[#080D18] border border-[rgba(167,179,198,0.16)] flex items-center justify-center">
                      {meta.icon}
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#A7B3C6] group-hover:text-[#42D9C8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <div className="space-y-1">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#A7B3C6]">
                      {channel.label}
                    </p>
                    <h3 className="font-display font-bold text-base text-[#F5F7FC]">
                      {channel.name}
                    </h3>
                    <p className="font-mono text-xs text-[#A7B3C6] truncate">
                      {channel.description}
                    </p>
                  </div>

                  <span className="inline-block font-mono text-xs text-[#42D9C8]">
                    {channel.actionText}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
