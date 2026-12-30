"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Achievements } from "@/components/Achievements";
import { CurrentlyExploring } from "@/components/CurrentlyExploring";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { MotionController } from "@/components/MotionController";
import { ScrollProgress } from "@/components/ScrollProgress";

export default function Home() {
  const [activeSection, setActiveSection] = useState("hero");

  return (
    <div className="min-h-screen flex flex-col bg-[#080D18] text-[#F5F7FC]">
      <ScrollProgress />
      <MotionController onActiveSectionChange={setActiveSection} />
      <Navbar activeSection={activeSection} />

      <main id="main-content" className="flex-1">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Achievements />
        <CurrentlyExploring />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
