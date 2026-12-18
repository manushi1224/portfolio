import NavBar from "./components/NavBar/NavBar";
import HeroSection from "./components/HeroSection/HeroSection";
import AboutSection from "./components/AboutSection/AboutSection";
import Experience from "./components/Experience/Experience";
import TechStack from "./components/TechStack/TechStack";
import Projects from "./components/Projects/Projects";
import ContactSection from "./components/ContactSection/ContactSection";

export default function Home() {
  return (
    <>
      <NavBar />
      <main className="min-h-screen bg-white">
        <HeroSection />

        <div id="about" className="scroll-mt-20 section-padding bg-white border-b border-paper-border">
          <AboutSection />
        </div>

        <div id="work" className="scroll-mt-20 section-padding bg-paper border-b border-paper-border">
          <Projects />
        </div>

        <div id="skills" className="scroll-mt-20 section-padding bg-white border-b border-paper-border">
          <TechStack />
        </div>

        <div id="experience" className="scroll-mt-20 section-padding bg-paper">
          <Experience />
        </div>

        <div id="contact" className="scroll-mt-20 section-padding bg-black text-white">
          <ContactSection />
        </div>
      </main>
    </>
  );
}
