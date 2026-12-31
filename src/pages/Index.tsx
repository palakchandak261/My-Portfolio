import { useEffect, useState } from "react";
import { Menu, Download } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import AchievementsSection from "@/components/AchievementsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import TechMarquee from "@/components/TechMarquee";

const Index = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fade sections in as they enter the viewport (hero stays visible immediately)
  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;
    const sections = Array.from(main.querySelectorAll("section")).slice(1);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sections.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    sections.forEach((el) => el.classList.add("reveal-section"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex min-h-screen bg-background">
      <ScrollProgress />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex-1 lg:ml-72 min-w-0">
        {/* Mobile top bar */}
        <div className="lg:hidden fixed top-0 left-0 right-0 z-40 h-14 glass-strong border-b border-border flex items-center justify-between px-4">
          <span className="font-display font-bold text-gradient text-base">Palak Chandak</span>
          <div className="flex items-center gap-1">
            <a
              href="/resume.pdf"
              download="Palak_Chandak_Resume.pdf"
              aria-label="Download resume"
              className="p-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Download size={19} />
            </a>
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-foreground p-2 hover:text-primary transition-colors"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        {/* Offset for mobile top bar */}
        <div className="lg:hidden h-14" />

        <HeroSection />
        <TechMarquee />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <AchievementsSection />
        <EducationSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
