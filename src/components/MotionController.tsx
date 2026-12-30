"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SECTION_IDS = [
  "hero",
  "about",
  "skills",
  "projects",
  "achievements",
  "learning",
  "contact",
];

export function MotionController({
  onActiveSectionChange,
}: {
  onActiveSectionChange?: (sectionId: string) => void;
}) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // 1. Active Section Detection via ScrollTrigger (works even in reduced motion)
      SECTION_IDS.forEach((id) => {
        const sectionEl = document.getElementById(id);
        if (!sectionEl) return;

        ScrollTrigger.create({
          trigger: sectionEl,
          start: "top center",
          end: "bottom center",
          onEnter: () => onActiveSectionChange?.(id),
          onEnterBack: () => onActiveSectionChange?.(id),
        });
      });

      if (prefersReducedMotion) {
        return;
      }

      // 2. Seamless Page Entrance
      const mainEl = document.getElementById("main-content");
      if (mainEl) {
        gsap.fromTo(
          mainEl,
          { opacity: 0 },
          { opacity: 1, duration: 0.4, ease: "power2.out" }
        );
      }

      // 3. Hero Layered Entrance
      const heroItems = gsap.utils.toArray<HTMLElement>(".hero-animate");
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }

      // 4. Masked Section Heading Reveals
      const headings = gsap.utils.toArray<HTMLElement>(".motion-heading-mask");
      headings.forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // 5. Staggered Content & Skill Reveals
      const staggerGroups = gsap.utils.toArray<HTMLElement>(".motion-stagger-group");
      staggerGroups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>(".motion-stagger-item");
        if (items.length === 0) return;

        gsap.fromTo(
          items,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: group,
              start: "top 84%",
              once: true,
            },
          }
        );
      });

      // 6. Individual Project Reveals
      const projects = gsap.utils.toArray<HTMLElement>(".motion-project-card");
      projects.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      // 7. Timeline Scroll-Linked Progression
      const rail = document.getElementById("learning-rail");
      const timelineWrap = document.getElementById("learning-timeline");
      if (rail && timelineWrap) {
        gsap.fromTo(
          rail,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineWrap,
              start: "top 75%",
              end: "bottom 75%",
              scrub: true,
            },
          }
        );
      }

      const timelineSteps = gsap.utils.toArray<HTMLElement>(".timeline-step-card");
      timelineSteps.forEach((step) => {
        const badge = step.querySelector<HTMLElement>(".timeline-step-badge");
        if (!badge) return;

        ScrollTrigger.create({
          trigger: step,
          start: "top 72%",
          onEnter: () => {
            badge.style.borderColor = "#42D9C8";
            badge.style.color = "#42D9C8";
          },
          onLeaveBack: () => {
            badge.style.borderColor = "rgba(100,139,255,0.35)";
            badge.style.color = "#648BFF";
          },
        });
      });
    });

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleLoad);
    const timer = setTimeout(() => ScrollTrigger.refresh(), 350);

    return () => {
      window.removeEventListener("load", handleLoad);
      clearTimeout(timer);
      ctx.revert();
    };
  }, [onActiveSectionChange]);

  return null;
}
