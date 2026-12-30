"use client";

import { useEffect, useState, type CSSProperties } from "react";
import FadeIn from "@/components/fade-in";
import Header from "@/components/portfolio/header";
import Hero from "@/components/portfolio/hero";
import TechStack from "@/components/portfolio/tech-stack";
import AboutCard from "@/components/portfolio/about-card";
import ProjectsCard from "@/components/portfolio/projects-card";
import SkillsCard from "@/components/portfolio/skills-card";
import ExperienceCard from "@/components/portfolio/experience-card";
import StatsCard from "@/components/portfolio/stats-card";
import ContactCard from "@/components/portfolio/contact-card";
import Services from "@/components/portfolio/services";
import Footer from "@/components/portfolio/footer";
import type { Section, Theme } from "@/components/portfolio/data";

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>("home");
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem("kaleb-theme");
    if (saved === "light" || saved === "dark") setTheme(saved);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    window.localStorage.setItem("kaleb-theme", next);
  };

  const goTo = (section: Section) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isHome = activeSection === "home";

  const themeVars = (
    theme === "dark"
      ? {
          "--bg": "#0b0810",
          "--header-bg": "rgba(11, 8, 16, 0.95)",
          "--card-bg": "rgba(23, 17, 31, 0.9)",
          "--code": "#0f0a16",
          "--text": "#f5f0f7",
          "--muted": "#c9bdd1",
          "--accent-text": "#d8c7de",
          "--heading": "#e4d3eb",
          "--surface": "rgba(255, 255, 255, 0.03)",
          "--border-soft": "rgba(255, 255, 255, 0.1)",
          "--grad-1": "#2a1d38",
          "--grad-2": "#1d1429",
          "--grad-3": "#120c1a",
        }
      : {
          "--bg": "#f6f1f8",
          "--header-bg": "rgba(246, 241, 248, 0.95)",
          "--card-bg": "rgba(255, 255, 255, 0.92)",
          "--code": "#17111f",
          "--text": "#241a30",
          "--muted": "#5d4c6b",
          "--accent-text": "#6f557d",
          "--heading": "#4a3560",
          "--surface": "rgba(36, 26, 48, 0.04)",
          "--border-soft": "rgba(36, 26, 48, 0.12)",
          "--grad-1": "#e9ddf2",
          "--grad-2": "#f3ebf8",
          "--grad-3": "#e2d2ec",
        }
  ) as CSSProperties;

  return (
    <main
      style={themeVars}
      className="min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)] transition-colors duration-300"
    >
      <div className="relative mx-auto w-full max-w-[1500px] px-4 pt-[132px] sm:px-6 lg:px-10 lg:pt-[76px]">
        <Header
          activeSection={activeSection}
          goTo={goTo}
          theme={theme}
          toggleTheme={toggleTheme}
        />

        {isHome && (
          <>
            <Hero goTo={goTo} />
            <TechStack />
          </>
        )}

        {(isHome ||
          ["about", "skills", "projects"].includes(activeSection)) && (
          <FadeIn>
            <section
              className={
                isHome
                  ? "mt-6 grid gap-6 xl:grid-cols-[1fr_1.55fr_1fr]"
                  : "mx-auto mt-10 grid max-w-4xl gap-6"
              }
            >
              <AboutCard
                visible={isHome || activeSection === "about"}
                goTo={goTo}
              />
              <ProjectsCard
                visible={isHome || activeSection === "projects"}
                goTo={goTo}
              />
              <SkillsCard visible={isHome || activeSection === "skills"} />
            </section>
          </FadeIn>
        )}

        {(isHome || ["experience", "contact"].includes(activeSection)) && (
          <FadeIn>
            <section
              className={
                isHome
                  ? "mt-6 grid gap-6 xl:grid-cols-[1fr_1.05fr_1.35fr]"
                  : activeSection === "experience"
                    ? "mx-auto mt-10 grid max-w-5xl gap-6 lg:grid-cols-2"
                    : "mx-auto mt-10 grid max-w-3xl gap-6"
              }
            >
              <ExperienceCard
                visible={isHome || activeSection === "experience"}
              />
              <StatsCard visible={isHome || activeSection === "experience"} />
              <ContactCard
                visible={isHome || activeSection === "contact"}
                theme={theme}
              />
            </section>
          </FadeIn>
        )}

        {isHome && <Services />}

        <Footer />
      </div>
    </main>
  );
}
