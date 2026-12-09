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
        {/* Hero Section */}
        <HeroSection />
        
        {/* About Section */}
        <div id="about" className="section-padding bg-white">
          <AboutSection />
        </div>
        
        {/* Projects/Work Section */}
        <div id="work" className="section-padding bg-gray-50">
          <Projects />
        </div>
        
        {/* Tech Stack Section */}
        <div id="skills" className="section-padding bg-white">
          <TechStack />
        </div>
        
        {/* Experience Section */}
        <div id="experience" className="section-padding bg-gray-50">
          <Experience />
        </div>
        
        {/* Contact Section */}
        <div id="contact" className="section-padding bg-white">
          <ContactSection />
        </div>
      </main>
    </>
  );
}
