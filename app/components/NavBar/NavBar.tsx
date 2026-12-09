"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Stack" },
  { id: "experience", label: "Experience" },
] as const;

const SECTION_IDS = [...NAV_ITEMS.map((item) => item.id), "contact"] as const;

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const visibleIds = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleIds.add(entry.target.id);
          } else {
            visibleIds.delete(entry.target.id);
          }
        });

        if (visibleIds.size > 0) {
          // Pick the section matching document order among those currently intersecting the viewport band
          const current = SECTION_IDS.find((id) => visibleIds.has(id));
          if (current) setActiveSection(current);
        } else {
          // Clear highlight when scrolled back above the first section (Hero)
          const firstSection = elements[0];
          if (firstSection && firstSection.getBoundingClientRect().top > window.innerHeight * 0.25) {
            setActiveSection("");
          }
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-40 py-4 px-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" onClick={closeMenu}>
          <span className="text-2xl font-display font-bold text-black">
            Manushi <span className="text-accent-primary">Oza</span>
          </span>
        </Link>
        
        <div className="md:hidden">
          <button 
            onClick={toggleMenu} 
            className="text-2xl focus:outline-none text-black"
            aria-label="Toggle menu"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
        
        <ul className="hidden md:flex items-center space-x-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <Link
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-3 py-2 transition-colors duration-200 font-medium ${
                    isActive
                      ? "text-accent-primary font-semibold"
                      : "text-gray-600 hover:text-accent-primary"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-3 right-3 -bottom-1 h-0.5 rounded-full bg-accent-primary transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href="#contact"
              aria-current={activeSection === "contact" ? "location" : undefined}
              className={`ml-4 px-6 py-2 bg-accent-primary text-white rounded-lg font-display font-semibold hover:bg-accent-secondary hover:text-white transition-all duration-200 ${
                activeSection === "contact"
                  ? "ring-2 ring-accent-primary ring-offset-2"
                  : ""
              }`}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
      
      {/* Mobile menu */}
      <div
        className={`md:hidden mt-4 space-y-2 ${isOpen ? "flex flex-col" : "hidden"}`}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <Link
              key={item.id}
              href={`#${item.id}`}
              onClick={closeMenu}
              aria-current={isActive ? "location" : undefined}
              className={`block px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? "text-accent-primary font-semibold bg-accent-primary/5"
                  : "text-gray-600 hover:text-accent-primary"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
        <Link
          href="#contact"
          onClick={closeMenu}
          aria-current={activeSection === "contact" ? "location" : undefined}
          className={`block px-3 py-2 bg-accent-primary text-white rounded-lg font-display font-semibold hover:bg-accent-secondary hover:text-white transition-colors ${
            activeSection === "contact" ? "ring-2 ring-accent-primary ring-offset-2" : ""
          }`}
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default NavBar;
